export const options = ['path','moon','glass','sand','bloom']
export const names = ['The approach','Nocturne','Mirror','Procession','In bloom']
export const design: string = 'path'
export const paired = true
export const mosaic = true
export const number = 0
export const key = 'theme-path'
export const initial = 'dark'
document.documentElement.dataset.design = design
document.documentElement.toggleAttribute('data-paired', paired)
document.documentElement.dataset.theme = initial
export const variants = ['story','museum','essay']
export const study: string = 'essay'
export const parts = ['Motivation','Story','Research','Interests','Hobbies','Books']
export const studyUrl = (_i:number, part=0) => part ? '?part='+part+'#/about' : '#/about'
export const currentPart = () => Number(document.querySelector('[data-current]')?.getAttribute('data-current')||0)
export const overview = () => './'+location.hash
