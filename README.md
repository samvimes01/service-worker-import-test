# Service Worker Example

Forked from [Service Worker Example from MDN repository](https://github.com/mdn/dom-examples/blob/main/service-worker/simple-service-worker/)

## Code as on MDN

Read on [MDN](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API/Using_Service_Workers)

- Static resources caching
- Navigation preload

## New code

- Static import of service worker
- Broadcast channel
- Different scope for service worker and main thread

Unfortunately static import of service worker [doesn't work](https://developer.mozilla.org/en-US/docs/Web/API/ServiceWorker#browser_compatibility) in Firefox and Safari Webview on iOS