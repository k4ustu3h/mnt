function patchElementClass(ElementClass) {
	const patchedFlag = Symbol.for("mnt.flushOnConnectDevPatched");
	if (typeof ElementClass?.addInitializer !== "function") return;
	if (ElementClass[patchedFlag]) return;

	ElementClass[patchedFlag] = true;
	ElementClass.addInitializer((instance) => {
		instance.addController({
			hostConnected() {
				if (!instance.hasUpdated && instance.isUpdatePending) {
					instance.performUpdate();
				}
			},
		});
	});
}

function watchCustomElementDefine(tagName) {
	const registryKey = Symbol.for("mnt.flushOnConnectDevWatchedTags");
	let watchedTags = customElements[registryKey];

	if (!watchedTags) {
		watchedTags = new Set();
		customElements[registryKey] = watchedTags;

		const originalDefine = customElements.define.bind(customElements);
		customElements.define = function define(name, constructor, options) {
			if (watchedTags.has(name)) {
				watchedTags.delete(name);
				patchElementClass(constructor);
			}
			return originalDefine(name, constructor, options);
		};
	}

	watchedTags.add(tagName);
}

/**
 * In dev mode, flushes initial Lit updates synchronously on DOM connect so parent
 * containers (e.g. M3eFormField) intercepting properties cannot trigger
 * Lit's class-field-shadowing check before first render.
 *
 * Uses ReactiveElement.addInitializer + addController rather than wrapping
 * prototype.connectedCallback so the patch works even if customElements.define
 * already cached lifecycle callbacks.
 *
 * @param {string | Function | Array<string | Function>} targets
 */
export default function flushOnConnectDev(targets) {
	if (!import.meta.env.DEV) return;

	const list = Array.isArray(targets) ? targets : [targets];
	for (const target of list) {
		if (typeof target === "string") {
			const defined = customElements.get(target);
			if (defined) {
				patchElementClass(defined);
			} else {
				watchCustomElementDefine(target);
			}
		} else if (typeof target === "function") {
			patchElementClass(target);
		}
	}
}
