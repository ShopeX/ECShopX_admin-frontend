/**
 * Copyright © ShopeX （http://www.shopex.cn）. All rights reserved.
 * See LICENSE file for license details.
 */
import { BasicLayout } from '@/layout/basic' // 主框架

const routes = [
  {
    component: BasicLayout,
    meta: {
      aliasName: 'sellers',
      icon: 'shop',
      keepAlive: true,
      title: '088817ee.0f09a8'
    },
    name: 'merchantSellers',
    path: '/merchant/sellers',
    children: [
      {
        name: 'merchantInfo',
        path: 'merchant-info',
        component: () => import('@/view/mall/marketing/merchantList/editor.vue'),
        meta: {
          aliasName: 'merchantinfo',
          icon: 'icon-merchant',
          title: '088817ee.82e4c8',
          permissions: ['sellers.merchantinfo']
        }
      },
      {
        name: 'storeList',
        path: 'store-list',
        component: () => import('@/view/mall/marketing/distributor'),
        meta: {
          aliasName: 'marketingdistributor',
          icon: 'icon-shop',
          title: '088817ee.a4d703',
          permissions: ['sellers.marketingdistributor']
        },
        children: [
          {
            path: 'editor/:itemId?',
            component: () => import('@/view/merchant/store'),
            meta: {
              title: '088817ee.922ec0',
              hidden: true
            }
          },
          {
            path: 'template/:distributor_id?',
            component: () => import('@/view/mall/marketing/distributor_template'),
            meta: {
              title: '088817ee.5da484',
              hidden: true
            }
          },
          {
            path: 'details/:id?',
            component: () => import('@/view/mall/marketing/distributor_details'),
            meta: {
              title: '088817ee.9d54ec',
              hidden: true
            }
          },
          {
            path: 'wxpaysetting',
            component: () => import('@/view/mall/marketing/distributor_wxpaysetting'),
            meta: {
              title: '088817ee.bd5e8a',
              hidden: true
            }
          },
          {
            path: 'alipaysetting',
            component: () => import('@/view/mall/marketing/distributor_alipaysetting'),
            meta: {
              title: '088817ee.135e7b',
              hidden: true
            }
          }
        ]
      },
      {
        name: 'afterSalesAddress',
        path: 'aftersales-address',
        component: () => import('@/view/mall/marketing/distributorAftersalesAddress'),
        meta: {
          aliasName: 'distributoraftersalesaddress',
          icon: 'icon-address',
          title: '088817ee.c096c4',
          permissions: ['sellers.distributoraftersalesaddress']
        }
      },
    ]
  }
]

export default routes
