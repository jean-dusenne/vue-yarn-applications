import { describe, it, expect } from 'vitest'

import { mount } from '@vue/test-utils'
import HelloWorld from '../HelloWorld.vue'
import { createAppI18n } from '../../i18n'

describe('HelloWorld', () => {
  it('renders properly', () => {
    const wrapper = mount(HelloWorld, {
      props: { msg: 'Hello Vitest' },
      global: { plugins: [createAppI18n('en')] },
    })
    expect(wrapper.text()).toContain('Hello Vitest')
  })
})
