<template>
  <component
    :is="isLink ? 'a' : 'button'"
    :class="classes"
    v-bind="elementAttrs"
    @click="onClick"
  >
    <lol-icon
      class="lol-button-icon"
      color="currentColor"
      aria-hidden="true"
      :is-loading="isLoading"
      :name="iconName"
    >
    </lol-icon>
    <span class="lol-button-content">
      <slot></slot>
    </span>
  </component>
</template>

<script>
import LolIcon from "../Icon/LolIcon";

export default {
  name: "LolButton",
  inheritAttrs: false,
  components: {
    "lol-icon": LolIcon,
  },
  props: {
    href: String,
    iconName: {
      type: String,
    },
    iconPosition: {
      type: String,
      default: "left",
      validator(iconPosition) {
        return ["left", "right"].indexOf(iconPosition) > -1;
      },
    },
    disabled: {
      type: Boolean,
      default: false,
    },
    isLoading: {
      type: Boolean,
      default: false,
    },
    type: {
      type: String,
      default: "primary",
      validator(type) {
        return (
          ["primary", "warning", "danger", "info", "success"].indexOf(type) > -1
        );
      },
    },
  },
  computed: {
    isLink() {
      return this.href != null;
    },
    elementAttrs() {
      const attrs = { ...this.$attrs };
      if (this.isLoading) attrs["aria-busy"] = "true";

      if (!this.isLink) {
        attrs.disabled = this.disabled;
      } else if (this.disabled) {
        attrs.role = "link";
        attrs["aria-disabled"] = "true";
        attrs.tabindex = -1;
      } else {
        attrs.href = this.href;
      }

      return attrs;
    },
    classes() {
      return [
        "lol-button",
        { [`lol-button-icon-${this.iconPosition}`]: true },
        `lol-button-${this.type}`,
      ];
    },
  },
  methods: {
    onClick(event) {
      if (this.disabled) {
        event.preventDefault();
        return;
      }
      this.$emit("click");
    },
  },
};
</script>

<style lang="scss" scoped>
@import "../../assets/styles/league-theme";

.lol-button {
  --lol-button-accent: #{$league-gold};
  --lol-button-highlight: #{$league-gold-bright};
  --lol-button-cut: 7px;
  --lol-button-shape: polygon(
    0 var(--lol-button-cut),
    var(--lol-button-cut) 0,
    100% 0,
    100% calc(100% - var(--lol-button-cut)),
    calc(100% - var(--lol-button-cut)) 100%,
    0 100%
  );

  position: relative;
  isolation: isolate;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5em;
  min-height: 36px;
  padding: 0.45em 1.15em;
  border: 0;
  background: transparent;
  color: $league-text;
  font: inherit;
  font-size: 14px;
  font-weight: 600;
  line-height: 1.4;
  letter-spacing: 0.035em;
  vertical-align: middle;
  cursor: pointer;

  &::before,
  &::after {
    position: absolute;
    z-index: -1;
    content: "";
    clip-path: var(--lol-button-shape);
    pointer-events: none;
  }

  &::before {
    inset: 0;
    background: var(--lol-button-accent);
    transition: background-color $league-motion;
  }

  &::after {
    inset: 1px;
    background: linear-gradient(180deg, $league-surface, $league-surface-deep);
    box-shadow: inset 0 -12px 20px -18px var(--lol-button-accent);
    transition: box-shadow $league-motion;
  }

  &:not(:disabled):not([aria-disabled="true"]):hover {
    color: #fff6e1;

    &::before {
      background: var(--lol-button-highlight);
    }
    &::after {
      box-shadow: inset 0 -14px 24px -12px var(--lol-button-accent);
    }
  }

  &:not(:disabled):not([aria-disabled="true"]):active::after {
    background: $league-surface-deep;
    box-shadow: none;
  }

  &:focus-visible {
    outline: 2px solid $league-focus;
    outline-offset: 3px;
  }

  &:disabled,
  &[aria-disabled="true"] {
    color: #a5a9af;
    cursor: not-allowed;

    &::before {
      background: #57616b;
    }
    &::after {
      box-shadow: none;
    }
  }

  > .lol-button-icon {
    flex: none;
  }
  &-icon-right > .lol-button-icon {
    order: 1;
  }

  &-success {
    --lol-button-accent: #6fa991;
    --lol-button-highlight: #a7dfbf;
  }
  &-warning {
    --lol-button-accent: #d89450;
    --lol-button-highlight: #ffc98c;
  }
  &-danger {
    --lol-button-accent: #c8777e;
    --lol-button-highlight: #f2a8ac;
  }
  &-info {
    --lol-button-accent: #7494ab;
    --lol-button-highlight: #aed1e5;
  }

  & + & {
    margin-left: 4px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .lol-button::before,
  .lol-button::after {
    transition: none;
  }
  .lol-button > .lol-button-icon {
    animation: none;
  }
}

@media (forced-colors: active) {
  .lol-button {
    border: 1px solid ButtonText;
    color: ButtonText;

    &::before,
    &::after {
      display: none;
    }
    &:not(:disabled):not([aria-disabled="true"]):hover {
      color: ButtonText;
    }
    &:disabled,
    &[aria-disabled="true"] {
      border-color: GrayText;
      color: GrayText;
    }
    &:focus-visible {
      outline-color: Highlight;
    }
  }
}
</style>
