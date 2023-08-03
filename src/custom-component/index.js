import Vue from 'vue'
const path = require('path')

import vText from '@/custom-component/VText/Component'
Vue.component('VText', vText)
const files = require.context("./svgs", true, /\.vue$/)
const svgs = []
files.keys().forEach(key => {
    const name = path.basename(key, '.vue')
    svgs.push(name)
})
svgs.forEach(key => {
    Vue.component(key, (resolve) => {
        resolve(require(`@/custom-component/svgs/${key}`).default)
    });
})