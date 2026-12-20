<template>
  <div class="lol-input-wrapper" :class="wrapperClasses" :style="{ width: width + 'px' }">
    <div class="lol-input-field">
      <span v-if="type === 'search'" class="lol-input-search-icon" aria-hidden="true"></span>
    <input
            v-bind="$attrs"
            v-on="inputListeners"
            class="lol-input-inner"
            :value="value"
            :disabled="disabled"
            :readonly="readonly"
            :placeholder="placeholder"
            :style="inputStyles"
            :type="type"
            :aria-invalid="$attrs['aria-invalid'] || (hintType === 'danger' ? 'true' : null)"
            @change="$emit('change', $event.target.value)"
            @focus="$emit('focus', $event.target.value)"
            @blur="$emit('blur', $event.target.value)"
            @input="$emit('input', $event.target.value)"
    >
    </div>
    <div class="lol-input-hint" v-if="hint">
      <lol-icon aria-hidden="true" class="lol-input-hint-icon" :name="iconName" :color="iconColor"></lol-icon>
      <small>{{hint}}</small>
    </div>
  </div>
</template>

<script>
  import LolIcon from "../Icon/LolIcon";

  export default {
    name: "LolInput",
    inheritAttrs: false,
    components: {LolIcon},
    props: {
      value: {
        type: String,
        default: ''
      },
      disabled: {
        type: Boolean,
        default: false
      },
      readonly: {
        type: Boolean,
        default: false
      },
      placeholder: {
        type: String,
        default: ''
      },
      iconName: {
        type: String
      },
      hint: {
        type: String
      },
      hintType: {
        type: String,
        validator(hintType) {
          return ['info', 'warning', 'danger', 'success'].indexOf(hintType) > -1
        }
      },
      type: {
        type: String,
        default: 'text'
      },
      width: {
        type: Number,
        default: 200
      },
      rect: {
        type: Boolean,
        default: true
      }
    },
    computed: {
      inputListeners() {
        const { input, change, focus, blur, ...listeners } = this.$listeners
        return listeners
      },
      wrapperClasses() {
        return [
          this.hintType && `lol-input-wrapper-${this.hintType}`,
          { 'is-disabled': this.disabled, 'is-search': this.type === 'search' }
        ]
      },
      inputStyles() {
        return {
          borderRadius: this.rect ? '0' : '4px'
        }
      },
      iconColor() {
        const colors = {
          info: '#7494ab',
          warning: '#d89450',
          danger: '#c8777e',
          success: '#6fa991'
        }
        return colors[this.hintType]
      }
    }
  }
</script>

<style lang="scss" scoped>
  @import '../../assets/styles/league-theme';

  .lol-input-wrapper {
    --lol-input-accent: #806b46;
    display: inline-flex;
    flex-direction: column;
    gap: 6px;
    max-width: 100%;
    color: $league-text;
    font-size: 14px;
    vertical-align: middle;
  }

  .lol-input-field { position: relative; width: 100%; }

  .lol-input-inner {
    box-sizing: border-box;
    display: block;
    width: 100%;
    min-width: 0;
    min-height: 38px;
    padding: 8px 12px;
    border: 1px solid var(--lol-input-accent);
    background: $league-surface-deep;
    color: $league-text;
    color-scheme: dark;
    font: inherit;
    line-height: 1.4;
    transition: border-color $league-motion;

    &::placeholder { color: #96958c; opacity: 1; }
    &:not(:disabled):hover { border-color: $league-gold; }
    &:focus {
      border-color: $league-gold-bright;
      outline: none;
    }
    &:disabled {
      border-color: #424b52;
      color: #828b92;
      cursor: not-allowed;
      &::placeholder { color: #828b92; }
    }
    &:read-only { color: #b9b4a6; }
  }

  .is-search .lol-input-inner { padding-left: 36px; }
  .lol-input-search-icon {
    position: absolute;
    top: 12px;
    left: 13px;
    width: 10px;
    height: 10px;
    border: 1.5px solid $league-gold;
    border-radius: 50%;
    pointer-events: none;
    &::after {
      position: absolute;
      top: 8px;
      left: 8px;
      width: 6px;
      height: 1.5px;
      background: $league-gold;
      transform: rotate(45deg);
      content: '';
    }
  }
  .is-disabled .lol-input-search-icon { opacity: .5; }

  .lol-input-hint {
    display: flex;
    align-items: baseline;
    gap: 6px;
    color: var(--lol-input-accent);
    line-height: 1.5;
    small { font-size: 12px; }
    &-icon { flex: none; align-self: center; }
  }
  .lol-input-wrapper-danger { --lol-input-accent: #c8777e; }
  .lol-input-wrapper-warning { --lol-input-accent: #d89450; }
  .lol-input-wrapper-info { --lol-input-accent: #7494ab; }
  .lol-input-wrapper-success { --lol-input-accent: #6fa991; }

  @media (prefers-reduced-motion: reduce) {
    .lol-input-inner { transition: none; }
  }
  @media (forced-colors: active) {
    .lol-input-inner:focus { outline: 2px solid Highlight; box-shadow: none; }
  }
</style>
