'use client';

import Script from 'next/script';

const yid = 44916361;

/**
 * функция для загрузки pixel image
 */
function YandexMetrikaPixel() {
  const pixelSource = `https://mc.yandex.ru/watch/${yid}`;

  /* eslint-disable @next/next/no-img-element */
  return (
    <noscript>
      <div>
        <img
          src={pixelSource}
          style={{ position: 'absolute', left: '-9999px' }}
          alt=""
        />
      </div>
    </noscript>
  );
}

/**
 * функция создающая скрипт для яндекс метрики
 */
export function YandexMetrikaTag({
  clickmap = true,
  trackLinks = true,
  accurateTrackBounce = true,
  webvisor = true,
}) {
  const scriptInjectorHTML = `
  (function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
  m[i].l=1*new Date();
  for (var j = 0; j < document.scripts.length; j++) {if (document.scripts[j].src === r) { return; }}
  k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)})
  (window, document, "script", "https://mc.yandex.ru/metrika/tag.js", "ym");
  `;

  return (
    <>
      <Script
        onReady={() => {
          (window as any).nativeFetch = window.fetch;

          let modifiedFetch = window.fetch;

          Object.defineProperty(window, 'fetch', {
            get() {
              return modifiedFetch;
            },
            set(value) {
              modifiedFetch = new Proxy(value, {
                apply(target, context, args) {
                  return Reflect.apply(
                    typeof args[0] === 'object' ? (window as any).nativeFetch : target,
                    context,
                    args,
                  );
                },
              });
            },
            configurable: true,
            enumerable: true,
          });
        }}
        id="Yandex.Metrika counter"
      >
        {scriptInjectorHTML}
        {
          `ym(${yid}, "init", {
            clickmap:${clickmap},
            trackLinks:${trackLinks},
            accurateTrackBounce:${accurateTrackBounce},
            webvisor:${webvisor},
            ecommerce: "dataLayer",
           })`
        }
      </Script>
      <YandexMetrikaPixel />
    </>

  );
}
