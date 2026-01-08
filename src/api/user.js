import request from '@/utils/request'


export function getUsers(data) {
    return request({
      url: '/v1/getUsers',
      method: 'post',
      data
    })
}

export function updateUser(data) {
  return request({
    url: '/v1/closeUser',
    method: 'post',
    data
  })
}

export function getDeviceList(data) {
  return request({
    url: '/v1/getDeviceList',
    method: 'post',
    data
  })
}