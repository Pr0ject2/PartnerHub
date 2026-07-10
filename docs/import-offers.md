# Импорт офферов

Сайт умеет читать дополнительные офферы из файла `data/imported-offers.json`.

Как работать:

1. Открой `data/imported-offers.example.json`.
2. Скопируй нужные объекты в `data/imported-offers.json`.
3. Для каждого оффера заполни поля:
   - `slug`
   - `name`
   - `category`
   - `network`
   - `tagline`
   - `excerpt`
   - `commission`
   - `geos`
   - `trafficSources`
   - `paymentModels`
   - `payoutFrequency`
   - `minimumPayout`
   - `advantages`
   - `suitableFor`
   - `limitations`
   - `trustScore`

Допустимые категории:

- `gambling`
- `betting`
- `binary-options`
- `forex`
- `dating`
- `finance`
- `sweepstakes`
- `crypto`
- `file-hosting`
- `nutra`
- `education`

Важно:

- Не копируй тексты конкурентов дословно.
- Лучше использовать собственные описания, фактические характеристики и переработанные обзоры.
- Если у двух офферов одинаковый `slug`, сайт возьмёт только первый.
