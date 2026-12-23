# UI Customization

You can extensively customize both the color scheme and the layout, based on your needs.

## guiOptions

Allows you to tweak the modal's and button's layout/position. Check the [dedicated section](/reference/configuration-reference.html#guioptions) for all available options.

::: info
Each modal has a different set of possible layouts and positions. A layout may also have one or more variants.
:::

Default configuration:
```javascript
guiOptions: {
    consentModal: {
        layout: 'box',
        position: 'bottom right',
        flipButtons: false,
        equalWeightButtons: true
    },
    preferencesModal: {
        layout: 'box',
        // position: 'left right',
        flipButtons: false,
        equalWeightButtons: true
    }
}
```

<br>

## Color schemes
The plugin ships with both a `light` (default) and a `dark` theme.

The dark theme can be enabled by adding the `cc--darkmode` class to the `html` element. You could also use javascript to toggle the dark mode on/off:
```javascript
document.documentElement.classList.add('cc--darkmode');
```

## Available css variables
You can create your own theme by overriding the plugin's CSS variables. The dark values apply when the `<html>` element has the `cc--darkmode` class.

::: details All CSS variables
#### General

| Variable                         | Used for                                                                                                               | Default                    |
| -------------------------------- | ---------------------------------------------------------------------------------------------------------------------- | -------------------------- |
| `--cc-font-family`               | Font of both modals                                                                                                    | system font stack          |
| `--cc-modal-border-radius`       | Corner radius of the modals                                                                                            | `.5rem`                    |
| `--cc-btn-border-radius`         | Corner radius of the buttons                                                                                           | `.4rem`                    |
| `--cc-modal-transition-duration` | Duration of the show/hide animation. The `bar` layouts use `.35s`, and it is `0s` when the user prefers reduced motion | `.25s`                     |
| `--cc-modal-margin`              | Distance between the consent modal and the edges of the window. `.5em` on screens up to 640px wide                     | `1rem`                     |
| `--cc-z-index`                   | Stacking order of the modals                                                                                           | `2147483647`               |
| `--cc-link-color`                | Color of the links in the modals                                                                                       | `var(--cc-btn-primary-bg)` |
| `--cc-pm-toggle-border-radius`   | Corner radius of the toggles                                                                                           | `4em`                      |

#### Colors

| Variable                      | Used for                                                                                              | Light                 | Dark                  |
| ----------------------------- | ----------------------------------------------------------------------------------------------------- | --------------------- | --------------------- |
| `--cc-bg`                     | Background of the modals                                                                              | `#ffffff`             | `#161a1c`             |
| `--cc-primary-color`          | Titles and main text                                                                                  | `#2c2f31`             | `#ebf3f6`             |
| `--cc-secondary-color`        | Descriptions and secondary text                                                                       | `#5e6266`             | `#aebbc5`             |
| `--cc-separator-border-color` | Lines between the parts of a modal                                                                    | `#f0f4f7`             | `#222a30`             |
| `--cc-overlay-bg`             | Dark overlay behind the preferences modal, and behind the consent modal with `disablePageInteraction` | `rgba(0, 0, 0, 0.65)` | `rgba(0, 0, 0, 0.65)` |

#### Buttons

| Variable                                | Used for                              | Light                            | Dark                               |
| --------------------------------------- | ------------------------------------- | -------------------------------- | ---------------------------------- |
| `--cc-btn-primary-bg`                   | "Accept" buttons: background          | `#30363c`                        | `#c2d0e0`                          |
| `--cc-btn-primary-color`                | "Accept" buttons: text                | `#ffffff`                        | `var(--cc-bg)`                     |
| `--cc-btn-primary-border-color`         | "Accept" buttons: border              | `var(--cc-btn-primary-bg)`       | `var(--cc-btn-primary-bg)`         |
| `--cc-btn-primary-hover-bg`             | "Accept" buttons on hover: background | `#000000`                        | `#98a7b6`                          |
| `--cc-btn-primary-hover-color`          | "Accept" buttons on hover: text       | `#ffffff`                        | `#000000`                          |
| `--cc-btn-primary-hover-border-color`   | "Accept" buttons on hover: border     | `var(--cc-btn-primary-hover-bg)` | `var(--cc-btn-primary-hover-bg)`   |
| `--cc-btn-secondary-bg`                 | Other buttons: background             | `#eaeff2`                        | `#242c31`                          |
| `--cc-btn-secondary-color`              | Other buttons: text                   | `var(--cc-primary-color)`        | `var(--cc-primary-color)`          |
| `--cc-btn-secondary-border-color`       | Other buttons: border                 | `var(--cc-btn-secondary-bg)`     | `var(--cc-btn-secondary-bg)`       |
| `--cc-btn-secondary-hover-bg`           | Other buttons on hover: background    | `#d4dae0`                        | `#353d43`                          |
| `--cc-btn-secondary-hover-color`        | Other buttons on hover: text          | `#000000`                        | `#ffffff`                          |
| `--cc-btn-secondary-hover-border-color` | Other buttons on hover: border        | `#d4dae0`                        | `var(--cc-btn-secondary-hover-bg)` |

#### Toggles

| Variable                               | Used for                         | Light                          | Dark                           |
| -------------------------------------- | -------------------------------- | ------------------------------ | ------------------------------ |
| `--cc-toggle-on-bg`                    | Toggle switched on               | `var(--cc-btn-primary-bg)`     | `var(--cc-btn-primary-bg)`     |
| `--cc-toggle-off-bg`                   | Toggle switched off              | `#667481`                      | `#525f6b`                      |
| `--cc-toggle-on-knob-bg`               | Knob of a toggle switched on     | `#ffffff`                      | `var(--cc-btn-primary-color)`  |
| `--cc-toggle-off-knob-bg`              | Knob of a toggle switched off    | `var(--cc-toggle-on-knob-bg)`  | `var(--cc-btn-primary-color)`  |
| `--cc-toggle-readonly-bg`              | Toggle of a `readOnly` category  | `#d5dee2`                      | `#343e45`                      |
| `--cc-toggle-readonly-knob-bg`         | Knob of a `readOnly` toggle      | `#fff`                         | `#5f6b72`                      |
| `--cc-toggle-readonly-knob-icon-color` | Lock icon on a `readOnly` toggle | `var(--cc-toggle-readonly-bg)` | `var(--cc-toggle-readonly-bg)` |

#### Preferences modal sections

| Variable                                       | Used for                                                       | Light                                | Dark                                |
| ---------------------------------------------- | -------------------------------------------------------------- | ------------------------------------ | ----------------------------------- |
| `--cc-cookie-category-block-bg`                | Section with a toggle: background                              | `#f0f4f7`                            | `#1e2428`                           |
| `--cc-cookie-category-block-border`            | Section with a toggle: border                                  | `#f0f4f7`                            | `var(--cc-section-category-border)` |
| `--cc-cookie-category-block-hover-bg`          | Section with a toggle on hover: background                     | `#e9eff4`                            | `#242c31`                           |
| `--cc-cookie-category-block-hover-border`      | Section with a toggle on hover: border                         | `#e9eff4`                            | `#232a2f`                           |
| `--cc-cookie-category-expanded-block-bg`       | Expanded section: background                                   | `transparent`                        | `transparent`                       |
| `--cc-cookie-category-expanded-block-hover-bg` | Expanded section on hover: background                          | `#dee4e9`                            | `var(--cc-toggle-readonly-bg)`      |
| `--cc-toggle-arrow-bg`                         | Arrow of an expandable section: background                     | `var(--cc-toggle-readonly-bg)`       | `var(--cc-toggle-readonly-bg)`      |
| `--cc-toggle-arrow-color`                      | Arrow of an expandable section: icon                           | `var(--cc-btn-secondary-color)`      | `var(--cc-btn-secondary-color)`     |
| `--cc-section-category-border`                 | Default value of other section variables, in the color schemes | `var(--cc-cookie-category-block-bg)` | `#1e2428`                           |

#### Footer

| Variable                   | Used for                               | Light                        | Dark                        |
| -------------------------- | -------------------------------------- | ---------------------------- | --------------------------- |
| `--cc-footer-bg`           | Background of the consent modal footer | `var(--cc-btn-secondary-bg)` | `#0c0e0f`                   |
| `--cc-footer-color`        | Text of the footer                     | `var(--cc-secondary-color)`  | `var(--cc-secondary-color)` |
| `--cc-footer-border-color` | Line above the footer                  | `#e4eaed`                    | `#060809`                   |
:::

## Disable transitions
You can disable all transitions simply by setting the transition duration to 0:

```css
#cc-main,
#cc-main .cm,
#cc-main .pm {
    --cc-modal-transition-duration: 0;
}
```

## How to change CSS variables:

1. Create a new `.css` file (or declare the style inline using the `<style>` tag)
2. Overwrite existing css variables:
   ```css
    #cc-main {
        /** Change font **/
        --cc-font-family: Roboto;

        /** Change button primary color to black **/
        --cc-btn-primary-bg: #000000;
        --cc-btn-primary-border-color: #000000;
        --cc-btn-primary-hover-bg: #444444;
        --cc-btn-primary-hover-border-color: #444444;

        /** Also make toggles the same color as the button **/
        --cc-toggle-on-bg: var(--cc-btn-primary-bg);

        /** Make the buttons a bit rounder **/
        --cc-btn-border-radius: 10px;
    }
    ```