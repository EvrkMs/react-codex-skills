# Источники и границы применимости

Срез 2026-12-16. Версии исполняемого стенда зафиксированы в [package.json](lab/package.json), [lock](lab/package-lock.json) и [образе SDK](lab/serve.sh). Для обновляемых страниц указана дата среза. Статьи о V8 объясняют модель, конкретный результат относится только к [замеру](VALIDATION.md). Версия исходного кода для чтения отличается от финального патча стенда.

## Credits · Авторство

EvrkMs and contributors wrote the 12 skills in this repository. We compared the following upstream skills when defining scope and routing. Their authors retain their rights. No third-party skill files are bundled. The links point to the revisions reviewed.

Все 12 навыков проекта написаны отдельно. Ниже указаны авторы и точные версии навыков, с которыми мы сверяли подходы и границы задач. Их исходники в комплект не входят. Ссылки на документацию, исследования и исходный код React приведены ниже.

- Vercel Engineering — [react-best-practices](https://github.com/vercel-labs/agent-skills/blob/18e8440f8e9eebe072fe1617bf19af957e942a97/skills/react-best-practices/SKILL.md) · MIT
- Vercel Engineering — [composition-patterns](https://github.com/vercel-labs/agent-skills/blob/18e8440f8e9eebe072fe1617bf19af957e942a97/skills/composition-patterns/SKILL.md) · MIT
- Vercel Engineering — [web-design-guidelines](https://github.com/vercel-labs/agent-skills/blob/18e8440f8e9eebe072fe1617bf19af957e942a97/skills/web-design-guidelines/SKILL.md)
- Addy Osmani and web-quality-skills contributors — [accessibility](https://github.com/addyosmani/web-quality-skills/blob/afa8da942115f2961fdbfa80807ea0b232ff6c00/skills/accessibility/SKILL.md) · MIT
- Anthropic — [frontend-design](https://github.com/anthropics/skills/blob/c82f95bc9d46711013adb11f692bcd915f559ce0/skills/frontend-design/SKILL.md) · [Apache 2.0](https://github.com/anthropics/skills/blob/c82f95bc9d46711013adb11f692bcd915f559ce0/skills/frontend-design/LICENSE.txt)
- OpenAI — [playwright](https://github.com/openai/skills/blob/49f948faa9258a0c61caceaf225e179651397431/skills/.curated/playwright/SKILL.md) · [Apache 2.0](https://github.com/openai/skills/blob/49f948faa9258a0c61caceaf225e179651397431/skills/.curated/playwright/LICENSE.txt)
- OpenAI — [security-best-practices](https://github.com/openai/skills/blob/49f948faa9258a0c61caceaf225e179651397431/skills/.curated/security-best-practices/SKILL.md) · [Apache 2.0](https://github.com/openai/skills/blob/49f948faa9258a0c61caceaf225e179651397431/skills/.curated/security-best-practices/LICENSE.txt)
- OpenAI — [security-threat-model](https://github.com/openai/skills/blob/49f948faa9258a0c61caceaf225e179651397431/skills/.curated/security-threat-model/SKILL.md) · [Apache 2.0](https://github.com/openai/skills/blob/49f948faa9258a0c61caceaf225e179651397431/skills/.curated/security-threat-model/LICENSE.txt)

## Аудит наборов

| Авторы и ревизия | Лицензия на проверенном уровне | Решение |
|---|---|---|
| [Vercel Engineering](https://github.com/vercel-labs/agent-skills/tree/18e8440f8e9eebe072fe1617bf19af957e942a97/skills) 11 декабря | MIT в метаданных react-best-practices и composition-patterns | react-best-practices охватывает Next.js, composition-patterns охватывает API компонентов. Свои react-performance и react-design-system разделяют измерение и проектирование без предположения о Next.js. |
| [Addy Osmani и участники](https://github.com/addyosmani/web-quality-skills/tree/afa8da942115f2961fdbfa80807ea0b232ff6c00) 24 августа | MIT | accessibility 2.0 шире React. Свой react-accessibility привязан к поведению после обновлений DOM и к клавиатурным проверкам. |
| [Anthropic](https://github.com/anthropics/skills/tree/c82f95bc9d46711013adb11f692bcd915f559ce0/skills/frontend-design) 4 декабря | LICENSE.txt Apache-2.0 для этой ревизии | Оставить визуальное направление за frontend-design. У локальной копии учитывать её собственные условия. |
| [OpenAI](https://github.com/openai/skills/tree/49f948faa9258a0c61caceaf225e179651397431/skills/.curated/playwright) 24 июня | LICENSE.txt Apache-2.0 | Оставить управление браузером за playwright. Собственный react-testing отвечает за файлы тестов. |

Код и текст этих коллекций не включены. В существующей установке web-design-guidelines отвечает за широкий UI-аудит. security-best-practices охватывает несколько языков, security-threat-model вызывается для модели угроз. Собственный react-security проверяет путь от данных до DOM и границы браузерной сессии. Серверный доступ остаётся за dotnet-security, HTTP-обработчики за aspnet-api-review, хост за aspnet-core. Для клиента создан react-api-integration.

Для остальных задач созданы отдельные инструкции. react-architecture проверяет граф TS вместо сборок .NET, typescript-standards задаёт правила сужения типов, react-state-management отвечает за владельца данных, react-forms за жизненный цикл черновика, react-runtime-internals за объяснение механизма и frontend-build за поставку ресурсов. [Карта выбора](ROUTING.md).

## Реализация React 19.2.4

- [ReactFiberWorkLoop.js](https://github.com/facebook/react/blob/v19.2.4/packages/react-reconciler/src/ReactFiberWorkLoop.js)
- [Scheduler.js](https://github.com/facebook/react/blob/v19.2.4/packages/scheduler/src/forks/Scheduler.js)

## react

- [Choosing the State Structure – React](https://react.dev/learn/choosing-the-state-structure)
- [useTransition – React](https://react.dev/reference/react/useTransition)
- [useEffect – React](https://react.dev/reference/react/useEffect)
- [memo – React](https://react.dev/reference/react/memo)
- [useContext – React](https://react.dev/reference/react/useContext)
- [Introduction – React](https://react.dev/learn/react-compiler/introduction)
- [React v18.0 – React](https://react.dev/blog/2022/03/29/react-v18)

## runtime

- [Maglev - V8’s Fastest Optimizing JIT · V8](https://v8.dev/blog/maglev)
- [Trash talk: the Orinoco garbage collector · V8](https://v8.dev/blog/trash-talk)
- [Web Vitals  |  Articles  |  web.dev](https://web.dev/articles/vitals)
- [Rendering performance  |  Articles  |  web.dev](https://web.dev/articles/rendering-performance)
- [Using Web Workers - Web APIs | MDN](https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API/Using_web_workers)
- [IndexedDB API - Web APIs | MDN](https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API)
- [Intersection Observer API - Web APIs | MDN](https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API)

## ui

- [User Notification | Web Accessibility Initiative (WAI) | W3C](https://www.w3.org/WAI/tutorials/forms/notifications/)
- [Dialog (Modal) Pattern | APG | WAI | W3C](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/)
- [TypeScript: TSConfig Option: strict](https://www.typescriptlang.org/tsconfig/strict.html)
- [Building for Production | Vite](https://vite.dev/guide/build)
- [Best Practices | Playwright](https://playwright.dev/docs/best-practices)
- [openapi-typescript | OpenAPI TypeScript](https://openapi-ts.dev/introduction)
- [Query Keys | TanStack Query React Docs](https://tanstack.com/query/latest/docs/framework/react/guides/query-keys)
- [Creating a React App – React](https://react.dev/learn/creating-a-react-app)

## security

- [Prevent Cross-Site Request Forgery (XSRF/CSRF) attacks in ASP.NET Core | Microsoft Learn](https://learn.microsoft.com/en-us/aspnet/core/security/anti-request-forgery?view=aspnetcore-10.0)
- [Cross Site Scripting Prevention - OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html)
- [Common components (e.g. &lt;div&gt;) – React](https://react.dev/reference/react-dom/components/common)
- [Resource-based authorization in ASP.NET Core | Microsoft Learn](https://learn.microsoft.com/en-us/aspnet/core/security/authorization/resourcebased?view=aspnetcore-10.0 ; rewritten summary of https://learn.microsoft.com/en-us/aspnet/core/security/authorization/resource-based?view=aspnetcore-10.0)

## extra

- [JavaScript execution model - JavaScript | MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Execution_model)
- [AbortController - Web APIs | MDN](https://developer.mozilla.org/en-US/docs/Web/API/AbortController)
- [Virtualize large lists with react-window  |  Articles  |  web.dev](https://web.dev/articles/virtualize-long-lists-react-window)
- [flushSync – React](https://react.dev/reference/react-dom/flushSync)
- [&lt;StrictMode&gt; – React](https://react.dev/reference/react/StrictMode)
- [&lt;Profiler&gt; – React](https://react.dev/reference/react/Profiler)

## stack

- [Build a React app from Scratch – React](https://react.dev/learn/build-a-react-app-from-scratch)
- [RTK Query Overview | Redux](https://redux-toolkit.js.org/rtk-query/overview ; rewritten summary of https://redux.js.org/toolkit/rtk-query/overview)
- [Get Started with React Hook Form](https://react-hook-form.com/get-started)
- [Web Storage API - Web APIs | MDN](https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API)
- [Process | Node.js v26.15.0 Documentation](https://nodejs.org/api/process.html)
- [TypeScript: Documentation - Narrowing](https://www.typescriptlang.org/docs/handbook/2/narrowing.html)
- [&lt;input&gt; – React](https://react.dev/reference/react-dom/components/input)
