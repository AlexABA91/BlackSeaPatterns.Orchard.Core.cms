# Black Sea Patterns

Сайт фестиваля Black Sea Patterns на Orchard Core CMS.

## Структура проекта

- `BlackSeaPatterns.Orchard.Core.cms/` — ASP.NET Core хост Orchard Core.
- `BlackSeaPatternsTheme/` — тема сайта: Liquid-шаблоны, стили, JavaScript и медиафайлы.
- `BlackSeaPatternsTheme/Recipes/blackseapatterns.recipe.json` — setup-рецепт Orchard Core с функциями CMS, типами контента и стартовым содержимым.

Хост подключает тему как проектную зависимость. Orchard Core формирует страницы из содержимого, а Liquid-шаблоны темы отображают его.

## Требования

- .NET 10 SDK

Отдельный шаг сборки JavaScript и CSS для текущей структуры не настроен: ресурсы темы находятся в `BlackSeaPatternsTheme/wwwroot/Assets/`.

## Запуск локально

Из корня репозитория:

```powershell
dotnet restore BlackSeaPatterns.Orchard.Core.cms.slnx
dotnet build BlackSeaPatterns.Orchard.Core.cms.slnx
dotnet run --project BlackSeaPatterns.Orchard.Core.cms/BlackSeaPatterns.Orchard.Core.cms.csproj --launch-profile https
```

Профиль `https` запускает сайт по адресу [https://localhost:7164](https://localhost:7164). При первом запуске пройди мастер настройки Orchard Core и выбери setup-рецепт BlackSea Patterns.

Если локальный HTTPS-сертификат не настроен, выполни:

```powershell
dotnet dev-certs https --trust
```

## Где менять сайт

- Liquid-шаблоны: `BlackSeaPatternsTheme/Views/`
- CSS: `BlackSeaPatternsTheme/wwwroot/Assets/css/`
- JavaScript: `BlackSeaPatternsTheme/wwwroot/Assets/js/`
- Изображения и видео: `BlackSeaPatternsTheme/wwwroot/Assets/`
- Setup-рецепт и начальные данные: `BlackSeaPatternsTheme/Recipes/blackseapatterns.recipe.json`

Основная проверка проекта — сборка решения командой `dotnet build`. Отдельного тестового проекта в solution сейчас нет.
