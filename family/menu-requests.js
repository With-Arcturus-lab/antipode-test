// 一覧を開く・詳細へ進む・戻る・閉じるたびに、ひとつ前の画面の通信を無効にする。
// サーバーに送った変更自体は取り消さず、一覧・確認時刻と画面への反映だけを制御する。
window.createFamilyMenuRequests = function ({ rpc, loadRooms = () => rpc('my_families'), setRooms, getRoom, showList, loadFailed, saved, saveFailed }) {
  let revision = 0;
  function leaveView() { revision++; }

  // 再発行は画面を離れても続く。完了した結果を保持するのは並行した一覧取得だけ。
  const resets = new Map();
  function pendingInvite(id) { return resets.get(id)?.request; }
  function resetInvite(room) {
    const id = room.id;
    if (resets.has(id)) return pendingInvite(id);
    const reset = { previous: room.code };
    resets.set(id, reset);
    reset.request = issueCode(id, reset);
    return reset.request;
  }

  async function issueCode(id, reset) {
    const controller = new AbortController();
    let timer;
    try {
      const timeout = new Promise(resolve => {
        timer = setTimeout(() => { resolve(null); controller.abort(); }, 15000);
      });
      const code = await Promise.race([rpc('reset_family_code', { room: id }, controller.signal), timeout]);
      reset.code = typeof code === 'string' && code ? code : null;
    } catch (_) {
      // サーバーで更新済みの可能性がある。次の一覧取得で確認するまで旧URLを配らない。
      reset.code = null;
    } finally {
      clearTimeout(timer);
      resets.delete(id);
    }
    const cached = getRoom(id);
    if (cached && cached.code === reset.previous) cached.code = reset.code;
    return reset.code;
  }

  async function run({ request, refresh = false, success, failure, refreshFailed = failure }) {
    const current = revision;
    let result;
    if (request) {
      try { result = await request(); }
      catch (_) { if (current === revision) failure(); return; }
      if (current !== revision) return;
      if (result === false || result === null || result?.ok === false) {
        failure(result?.reason);
        return;
      }
    }
    if (refresh) {
      const concurrent = new Map(resets);
      let rooms;
      try { rooms = await loadRooms(); }
      catch (_) { if (current === revision) refreshFailed(); return; }
      if (current !== revision) return;
      // 一覧が後着した場合、同じ部屋の旧コードだけを補正する。
      // 別端末で変わったコード、メンバー、鍵、退出済みの部屋には触れない。
      for (const room of rooms) {
        const reset = concurrent.get(room.id);
        if (reset && reset.code !== undefined && room.code === reset.previous) room.code = reset.code;
      }
      setRooms(rooms);
    }
    success(result);
  }

  function open() {
    leaveView();
    return run({ refresh: true, success: showList, failure: loadFailed });
  }

  function saveNick(room, nick) {
    return run({
      request: () => rpc('set_family_nick', { room, nick }),
      refresh: true, success: saved, failure: saveFailed,
    });
  }

  return { open, saveNick, leaveView, run, pendingInvite, resetInvite };
};
