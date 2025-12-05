const STATE = {
  calls: 0,
};

export const CHANNEL_NAME = "app_channel";

export const ACTION_TYPES = {
  DO_STUFF: "DO_STUFF",
  STUFF_DONE: "STUFF_DONE",
};

export function doStuff({ isSw } = { isSw: false }) {
  STATE.calls++;

  const thread = isSw ? "service worker" : "main thread";
  console.log(`doStuff was called ${STATE.calls} times in ${thread}`);
  
  return STATE.calls;
}
