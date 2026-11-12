<template>
  <div class="lol-button-group">
    <slot></slot>
  </div>
</template>

<script>
  export default {
    name: "LolButtonGroup",
    mounted() {
      for (let node of this.$el.children) {
        let name = node.nodeName.toLowerCase();
        if (name !== 'button' && !(name === 'a' && node.classList.contains('lol-button'))) {
          console.warn(`lol-button-group component should have lol-button child, but detect <${name}>`);
        }
      }
    }
  }
</script>

<style lang="scss" scoped>
  .lol-button-group {
    display: inline-flex;
    vertical-align: middle;

    > .lol-button {
      --lol-button-shape: inset(0);

      &:first-child {
        --lol-button-shape: polygon(0 var(--lol-button-cut), var(--lol-button-cut) 0,
          100% 0, 100% 100%, 0 100%);
      }

      &:last-child {
        --lol-button-shape: polygon(0 0, 100% 0, 100% calc(100% - var(--lol-button-cut)),
          calc(100% - var(--lol-button-cut)) 100%, 0 100%);
      }

      &:only-child {
        --lol-button-shape: polygon(0 var(--lol-button-cut), var(--lol-button-cut) 0,
          100% 0, 100% calc(100% - var(--lol-button-cut)),
          calc(100% - var(--lol-button-cut)) 100%, 0 100%);
      }

      & + .lol-button { margin-left: 1px; }
      &:focus-visible { z-index: 1; }
    }
  }
</style>
