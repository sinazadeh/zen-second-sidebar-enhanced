export class AppStartupWrapper {
  /**
   * Restarts the browser the way Firefox's own restart prompts do: observers
   * of "quit-application-requested" (e.g. a download or unsaved-form
   * prompt) get the chance to cancel it first.
   *
   * @param {boolean} [clearStartupCache] what about:support's "Clear startup
   *   cache..." does: the caches are rebuilt on the next launch
   * @returns {boolean} false if the restart was cancelled
   */
  static restart(clearStartupCache = false) {
    const cancelQuit = Cc["@mozilla.org/supports-PRBool;1"].createInstance(
      Ci.nsISupportsPRBool,
    );
    Services.obs.notifyObservers(
      cancelQuit,
      "quit-application-requested",
      "restart",
    );
    if (cancelQuit.data) {
      return false;
    }
    if (clearStartupCache) {
      Services.appinfo.invalidateCachesOnRestart();
    }
    Services.startup.quit(
      Ci.nsIAppStartup.eAttemptQuit | Ci.nsIAppStartup.eRestart,
    );
    return true;
  }
}
