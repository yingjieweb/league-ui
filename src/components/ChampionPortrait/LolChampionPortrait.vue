<template>
  <button
    type="button"
    class="lol-champion-portrait"
    :class="{ active: isActive }"
    :title="champion"
    :aria-label="$attrs['aria-label'] || champion || 'Champion portrait'"
    :aria-pressed="isActive"
    @click="$emit('click')"
  >
    <span class="lol-champion-portrait-avatar" :class="size" :style="avatarStyles" aria-hidden="true"></span>
  </button>
</template>

<script>
  export default {
    name: "LolChampionPortrait",
    props: {
      champion: {
        type: String,
      },
      size: {
        type: String,
        validator(size) {
          return ['small', 'middle', 'large'].includes(size)
        }
      },
      isActive: {
        type: Boolean,
        default: false
      },
      url: {
        type: String
      }
    },
    computed: {
      avatarStyles() {
        const portrait = this.url || (this.champion &&
          `https://ddragon.leagueoflegends.com/cdn/16.22.1/img/champion/${encodeURIComponent(this.champion)}.png`)
        return portrait ? { backgroundImage: `url(${JSON.stringify(portrait)})` } : {}
      }
    }
  }
</script>

<style scoped lang="scss">
  @import '../../assets/styles/league-theme';

  .lol-champion-portrait {
    display: inline-flex;
    position: relative;
    flex: none;
    padding: 2px;
    vertical-align: middle;
    border: 1px solid #635741;
    border-radius: 0;
    background: $league-surface-deep;
    cursor: pointer;
    transition: border-color $league-motion, box-shadow $league-motion;

    &:hover {
      border-color: $league-gold;
    }

    &.active {
      border-color: $league-gold-bright;
      box-shadow: 0 0 0 1px $league-gold, 0 0 12px rgba($league-gold, .24);
    }

    &:focus-visible {
      outline: 2px solid $league-focus;
      outline-offset: 3px;
    }

    &-avatar {
      width: 64px;
      height: 64px;
      background: $league-surface center / cover no-repeat;

      &.small {
        width: 52px;
        height: 52px;
      }

      &.large {
        width: 76px;
        height: 76px;
      }
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .lol-champion-portrait { transition: none; }
  }
</style>
