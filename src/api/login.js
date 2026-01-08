import request from '@/utils/request'


export function login(data) {
    return request({
      url: '/v1/passAuth',
      method: 'post',
      data
    })
  }

export function getSmsCode(data) {
    return request({
      url: '/v1/getSmsCode',
      method: 'post',
      data
    })
  }

export function checkSmsCode(data) {
    return request({
      url: '/v1/checkSmsCode',
      method: 'post',
      data
    })
  }