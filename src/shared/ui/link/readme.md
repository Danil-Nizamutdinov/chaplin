# ULink

![ULink](./screen.png)

Передавайте текст и иконки через `children`. Для отступа между ними используйте `className`.

```tsx
<ULink href={ROUTE_PATH.services} className="t7 gap-4">
  {t('services')}
  <Icon icon={IconsArray.arrow} className="-rotate-135" aria-hidden />
</ULink>
```

По умолчанию `LINK_SIZE.regular` задаёт минимальную высоту 44 px. Для высоты по содержимому используйте `LINK_SIZE.auto`, для крупных ссылок — `LINK_SIZE.large`.
