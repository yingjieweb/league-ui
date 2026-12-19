import {expect} from 'chai'
import {mount} from '@vue/test-utils'
import LolChampionPortrait from "../../../src/components/ChampionPortrait/LolChampionPortrait"

describe('LolChampionPortrait.vue', () => {
  it('should exist', () => {
    const wrapper = mount(LolChampionPortrait)
    expect(wrapper).to.exist
  })

  describe('props', () => {
    it('renders props.champion when passed', () => {
      const wrapper = mount(LolChampionPortrait, {
        propsData: {
          champion: 'Vi'
        }
      })
      expect(wrapper.find('.lol-champion-portrait-avatar').attributes().style).to.equal('background-image: url("https://ddragon.leagueoflegends.com/cdn/16.22.1/img/champion/Vi.png");');
    })

    it('renders props.size when passed', () => {
      const wrapper = mount(LolChampionPortrait, {
        propsData: {
          champion: 'Vi',
          size: 'large'
        }
      })

      expect(wrapper.find('.large').exists()).to.equal(true)
    })

    it('renders props.isActive when passed', () => {
      const wrapper = mount(LolChampionPortrait, {
        propsData: {
          champion: 'Vi',
          isActive: true
        }
      })

      expect(wrapper.find('.active').exists()).to.equal(true)
    })

    it('renders props.url when passed', () => {
      const wrapper = mount(LolChampionPortrait, {
        propsData: {
          url: '/xxx'
        }
      })
      expect(wrapper.find('.lol-champion-portrait-avatar').attributes().style).to.equal('background-image: url("/xxx");');
    })
  })
})