# Changelog

All notable changes to this project will be documented in this file. See [standard-version](https://github.com/conventional-changelog/standard-version) for commit guidelines.

## [4.24.0](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v4.23.0...v4.24.0) (2026-12-11)

## [4.23.0](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v4.22.0...v4.23.0) (2026-11-13)

## [4.22.0](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v4.21.0...v4.22.0) (2026-11-06)

## [4.21.0](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v4.20.0...v4.21.0) (2026-10-30)


### Features

* 表单项支持 flex 布局，轮播挂件弹窗改用 flex (ECX-8057) ([aa9034f](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/aa9034ff80ae342c38177b3c08734120234df9c7))
* 多规格仅需至少一组勾选规格值并修正商城 SKU 组合逻辑 ([ce3740c](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/ce3740c9bcd330cfde4b7ea26f6c1f322306cba8))
* 会员标签页改为标签组管理，抽离 CompAddTag/CompTagList (ECX-8068) ([21a2b05](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/21a2b053cae99c18c9a7c481318c89eee6e69010))
* 路径弹窗下线文章；软文商品卡片与商品列表区分及 i18n ([7799d02](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/7799d029ea5ac2653979981381561b2dd25d00c9))
* 内购活动折扣文案改为内购提醒并补充展示位置说明 ([0152785](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/0152785dfdaeb44af206d4aaba3eb83593dd2f24))
* 内容分区与电梯挂件增加状态栏背景色配置（仅吸顶时可配置） ([703f0eb](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/703f0ebd0cf5589aa17342c88a74593c34370601))
* 企业购 Logo 文案、活动时间与导出引导优化 ([6cc7453](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/6cc74537eaddfd7ff932481f68d737a01942439b))
* **企业购:** 活动表单新增列表海报并修复价格展示配置解析 ([1d751af](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/1d751afc28d7c9e64e3fd29a3a27d068cb40d3be))
* **企业购:** 活动管理列表展示活动ID ([cd5682a](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/cd5682a32a88a4f26c6c63d3e976794193f9c986))
* 全屏轮播挂件弹窗表单项改用 flex 布局 ([6fbfa4f](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/6fbfa4fcda49add868ff3b0209ef2cd56ca90c2f))
* 券管理列表新增创建店铺与适用店铺列并做 i18n ([d0631c1](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/d0631c173cc1e8e6726d9b9b1a69d9d3e7019a21))
* 商城信息移除登录页背景配置；加价购待开始操作列单行展示并优化图标区 ([dcd3dc6](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/dcd3dc6c3aeb1415675cce55cdfd604e870f5d57))
* 售后地址选择店铺请求带上 show_distributor_self=1 ([d069645](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/d069645ed5882f7eb585a64c19ae83f8765c708f))
* 销售分类投放路径与开关文案，SpForm 支持 item.style ([c0848ed](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/c0848edce2f676af5b982c79a6ec6446d9be16ee))
* 销售分类在 PLATFORM 版本隐藏前端展示相关开关与列 ([4763764](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/4763764a451516966c46bdbd65b94f301aa8c6b9))
* 优惠券数据列表支持手机号查询并补充ERP提示 ([17d7583](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/17d75830b67e365a81122299bbecfb9923bf250e))
* 优惠券选择器增加创建店铺/适用店铺列并做 i18n (ECX-8039) ([3f11537](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/3f1153730ab0038a222fc672f36fb77524fc4632))
* 员工内购亲属活动时间支持日期时间范围 ([8ebc7e9](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/8ebc7e94a4fa448f1dced7b2422473d7726dbe92))
* **装修:** 附近商家并入店铺挂件并修复路径选择翻译 ([d88aa5c](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/d88aa5c275c0f89e9bad43e6423bb6ddb342dbf9))
* 装修路径增加我的优惠券并补模板链接 i18n ([a6b7ca5](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/a6b7ca55d28b6aaed12ba47f071940e0482b4fa7))
* Build store widgets and coupon widgets ([988394f](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/988394f8f7d8bdaf07132445bd40b3807d2cf417))
* configsetting、wgt_shop wgt_store-alphabet ([fcbb51a](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/fcbb51a147f26053847ee208d81061854b381623))
* **decorate:** 店铺装修 scene=1003 支持页面设置 (ECX-8086) ([ddc148d](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/ddc148d936cce7c5513945ff67bd97274f348be9))
* **decorate:** 轮播保存测高、视频不展示热区、预览布局调整 ([824f8a1](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/824f8a19743f6db21f25c9257dc14cb89e3b1881))
* **decorate:** 装修挂件 transformIn/transformOut 统一透传 id ([2c28fb6](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/2c28fb6c50301e02076e64f83f8978e5609de499))
* Decoration pendant content ([ca66477](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/ca6647788cd09d76762d5916206a930b81874e63))
* **enterprise:** 企业新增/编辑登录类型移除二维码 ([f2a757b](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/f2a757be6a19f883230dbc4214d7068275baa202))
* **i18n:** 侧栏菜单按路由 meta.title 翻译展示 ([076a4f0](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/076a4f0364f90f92df9775237122ee2a445ad189))
* **picker:** 活动报名挂件改 list 接口、加状态列并 i18n (ECX-8088) ([152845f](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/152845fdee5d5bb09eb0cb3fc42eff4e6ee9fb62))
* **settings:** show related stores on platform account list ([0b238ac](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/0b238ac1cac9a925c9e311a6c7c13aa003beb0ab))
* skill create ([506385c](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/506385c4197e34b416518c1b4e8ecb956234a75b))


### Bug Fixes

* 8411 ([f492a30](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/f492a30bbf994bf325dfad972ade13b9197e45d9))
* 报名记录导出与筛选一致、兑换券 VIP 等级按 lv_type 回显（ECX-8283/8282） ([8a50a3a](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/8a50a3a4de06aad75f1738f7c9ca78921a68eefb))
* 菜单 ([d000521](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/d00052149e83a93e2ecab2b7c3d528a4c84eb1c4))
* 操作按钮 ([a3a7084](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/a3a708472080ed411aaa619138303f064675a61d))
* 电脑系统判断 ([eefaf8f](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/eefaf8f54352b4794ae69f2486d4760cfa178813))
* 店铺模板导航与经营数据图表金额单位 ([6f39754](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/6f3975432695c27b67d90b9547084ef7e60c248b))
* 店铺详情报错 ([6a2d932](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/6a2d932aa647486c64ad7cb9262abda2a2416077))
* 店铺支付配置默认true ([3ec680f](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/3ec680f6abd90d62ff8bb8928974b32802386657))
* 店铺字母表列表挂件 ([729ae93](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/729ae93d187ba1b00ce3888febf89b2407e318ac))
* 店铺initmap ([0d110a6](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/0d110a60233df20ae9b4d10e8e1341c8e448dcdf))
* 订单详情供应商端展示原隐藏卡片区块 ([3c06564](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/3c06564f7f481f1686e3e341ac49f8f7a59f1e56))
* 短期活动 ([91f87ed](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/91f87edcee6f3b01fb07621a7b6e2843310a3427))
* 兑换券-隐藏短期活动 ([439ce21](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/439ce21f1a495269fee6a5760e878c22d94535b0))
* 放开平台端销售分类列表操作列显示限制 ([f6a7487](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/f6a7487a711fe312474413956d981f341ea36bd2))
* 分类 ([bc7b156](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/bc7b156317fb92c88522511af91970510eafc853))
* 分类报错 ([de64f7d](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/de64f7dc2679add68cca0691424af508bc994ab1))
* 富文本图片上传改用 $root.$picker 修复 initLifecycle 报错 ([57ee409](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/57ee409a494bd83f5983d02c363eea45c288bfbb))
* 挂件 ([5fcf3b0](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/5fcf3b096d0c4627a14b7b56b932786865bfe459))
* 挂件热区 ([38eb124](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/38eb1247dd1f3fe249e6e87366212c246ea2a9a5))
* 关联方案商品 ([152eafd](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/152eafdd3b5405beca2d466d3592c3f0a337eb02))
* 恢复b2c命令 ([d3121d6](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/d3121d64c91ff9345f330db00a803efef79677eb))
* 会员列表-标签筛选 ([19214a3](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/19214a3c229b9ceef4757f6e27a1f8dbd23b4ad7))
* 会员列表-性别 ([26d89c5](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/26d89c5792dbf25b9ed04aa51882c3e1763fa0c7))
* 会员列表\&更换店铺 ([2734e0f](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/2734e0feb1b4ea92bc2d7815aa75d709f4975f47))
* 会员列表分页显示 ([42e6fd1](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/42e6fd1cf5b3b34852660140ec11a691ca76fb19))
* 会员详情-脱敏数据显示有问题 ([2a68fee](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/2a68feed8392b511efb0a0ac3b918707104720d8))
* 会员中心 ([f18a646](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/f18a6465d7a6b9279d757dd6ede4806cefb1a446))
* 积分商品-销售分类处理 ([4be786d](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/4be786df562f524b97ada07b7892f95c01542044))
* 积分商品规格保存 ([1a249aa](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/1a249aa88d5822bfc68f954c6ba03176d8ef2f39))
* 积分商品列表-批量更改销售分类 ([9db2deb](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/9db2deb99189616428fcad4e05ddd6e3693e6947))
* 进店规则 ([942911a](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/942911a365c9e8e42bf8a797ec841af6b09d495c))
* 进店规则 ([2780bf8](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/2780bf855b503358479435221ac704de05178dd6))
* 开屏广告-热区配置更新 ([c40cc96](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/c40cc965d3a8028fbec2b737fcb2b85b8909e545))
* 酷家乐商品-绑定方案传goodsid ([037759f](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/037759fbcfec4b9ab0c302a96a674ab6b6f8a0d0))
* 跑马灯默认文案改为 i18n 翻译值 ([4993cf3](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/4993cf31d1a7d944fb3bdd05419eab0e3734d5ec))
* 平台版员工列表隐藏关联分销商列并优化角色列宽度 ([d0c0acf](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/d0c0acfe97d134ae5d6fa92e8ca07c4574f768d5))
* **企业购:** 内购活动表单「优惠说明」文案改为内购提醒 ([b8deac7](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/b8deac749618c38621ce670a7b2a35c91831637f))
* 企业列表按钮显示不全 ([783ac30](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/783ac309f5c461fc43c5792ff9121ed884d84245))
* 券过滤导购券 ([925a112](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/925a1123f22e9634f4d61fc836372e5358f98922))
* 券列表隐藏店铺 ([4bf07de](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/4bf07de10314ec2c0d05dbc5116cc68c99bf9c02))
* 热区横纵向与供应商审核、领券中心路径文案 ([09cc79f](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/09cc79fff479f8da571d7bf5c7f420c0e6696ac4))
* 热区纵向模式样式类名与模板一致 ([bc089f4](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/bc089f462f1a3e4563f4fb37e0f43bafcabc877e))
* 人群圈选bug修复 ([44877d8](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/44877d8a89812dc72204a25816c806d8bdec7f0d))
* 软文商品卡片 goodsCard 落库解析与样式保存一致 ([5c99382](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/5c9938249b2cfb65441c9e9773db1b09dffdba9d))
* 三级菜单支持多开且当前路由父级不自动收起 (ECX-8069) ([4567551](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/456755169b4335236672cd2efa9987e626dd051d))
* 删除dist ([e4927b0](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/e4927b03d8501cac2cd1219342596e6378cc11eb))
* 商城协议 putRulesInfo 使用 application/json ([e226754](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/e226754bc332ff1552c4062b168684f80609f529))
* 商品分类改成销售分类 ([2cb4c01](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/2cb4c013c45307d5b81d8eb718b719bd8d561191))
* 商品视频可删除 + 店铺白名单勾选列与导出逻辑优化 ([21a43ca](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/21a43cac70ed641f439624e264084080b087086b))
* 推送 ([3cb5ed5](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/3cb5ed56a2004eb232356541f39a7eb2e513b9e3))
* 外部小程序配置页 data 与 computed 重名及列表列 minWidth ([e6024eb](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/e6024eb8a2f5b8c9f9d258f8af6d600abf8b11f4))
* 晚安-导购券 ([20c9961](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/20c996173100cd3997c77b8c00463104d318cc9b))
* 微信支付证书保存时保留 File 对象，避免传成 [object Object] ([e44ed9a](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/e44ed9aa6197e72eedac340287348eb700661672))
* 微信支付证书校验 ([f72bc87](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/f72bc87ab614720df0c5a89fe00df8346ccd71f9))
* 维护店铺 ([719129f](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/719129f53e42595e9f2e354cf9ee7c3bf09325cb))
* 文案 ([b0aaa1d](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/b0aaa1dfe42426b089c1faf43e0be34d421a32d7))
* 线下支付-默认选项 ([ff4e411](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/ff4e4116c071798c710e3f0604a3eeb62bf52776))
* 线下支付配置默认值 ([ef8f916](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/ef8f9165595ff762e8082aabe13eef397a441a52))
* 销售分类「前台是否显示」在平台版不再隐藏 ([efe473c](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/efe473c11369a875e9f1d0f8ee822cacc486ffb5))
* 小程序导航配置 ([925be54](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/925be54b5efad2e26c80a57276d602151e19cd98))
* 修复 d41d8cd9.e5f6g7 重复 key，导出成功提示与卖家承担运费分离 (ECX-8079) ([c691b81](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/c691b817bcb5d30eabe4155be8c21001309125e3))
* 修复 zh/en/ar 语言包末尾 JSON 结构 ([c956ea5](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/c956ea533f8ca613cb306f6f17e5ff827b6b1da1))
* 修复滚动指令触底判断并清理监听 ([fc94e0b](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/fc94e0b758101312458e84c0709c91f2c721dfef))
* 修复合并冲突问题 ([97400bc](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/97400bcede250e6340a48a4a3511031cdf376b9c))
* 修复加价购与限购会员等级回显及列表展示 ([61a0a2a](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/61a0a2add44a0d41f8283ee9f6612d2c43bc18af))
* 修复自营商品同步所有店铺弹窗文案 ([b7602f7](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/b7602f7d7038dcab4c4ba953ed4f0f2f584470c1))
* 修正积分商品单位与价格文案映射 ([e211a2e](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/e211a2e369e4ec254197c485fecc7d79e3a6e1f3))
* 修正热区横纵向默认值与渲染判断 ([ee1d37d](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/ee1d37d7e05bc977588bf636d0db47c8af2d9037))
* 移除企业管理二维码入口并固定活动ID列 ([92abc44](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/92abc44ee1cb0669df9a45c6c76bff2a2310aec4))
* 优化内购活动返回刷新与首页装修入口 ([a51eefa](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/a51eefa6351b154ca478b607fb674f1a8cb2ada8))
* 装修指定商品 picker 回显与去重覆盖 ([7ab1a84](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/7ab1a847bb7b9cf65a51e0d6e4b3be2467b28972))
* 自定义页页面装修 ([6bb12c4](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/6bb12c459993b8fb7bf0f8c4becda823321a3ade))
* 自提path完善 ([dd6d214](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/dd6d2145fe41f0c6e5533f9f548e43fe5c7c7772))
* 自营商品列表审核列 loginType 与批量审核确认文案 ([f2918a4](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/f2918a42d3092e5ac9b600a50038b25ac8a2875f))
* aftersaleExport ([c1e4a90](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/c1e4a9097c8225d5fbe1e1938faca9aadf1191df))
* align ([9603c79](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/9603c797cd93562a217c2d7a57968a07117d9113))
* **all:** i18n bug 修复 ([4c74dfd](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/4c74dfd81a9ba7b83d2d9f8be511b53424c020a6))
* **all:** i18n-translate ([9e8a96e](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/9e8a96e52db593fc5d13d7b1b625c176c9d26ef6))
* ar-us time-pop ([05b9b2d](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/05b9b2d960063db3a8cebe72d96231197a869fce))
* arLayout ([fc4e6be](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/fc4e6be2949c17e6e95c61b93c7138ad5b356651))
* b2b-kjl分类传商品id ([a33b3e3](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/a33b3e35f5a57ad9f3e73e78f5dc1fa3d957c6e4))
* **b2b:** 拉去商品 ([7b8da45](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/7b8da45ef11c5bf47889fa941b9fb92c735eac7c))
* brnad ([76eb022](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/76eb02282d7c9928c02006c2e3c81d6a810a21e2))
* btnlist ([7209bed](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/7209bed1a2eff7dc0e664df8cb40fd9660a1c411))
* bug ([a704171](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/a704171149e75add564f7633510e3b44286e0b2f))
* buglist ([cb18d0f](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/cb18d0f6411202aaa54909b21afdc0ffb39c5ce7))
* buglist ([b95071b](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/b95071b0c02e4f00d28356d6e5fae53706f59485))
* buglist ([e3a0b79](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/e3a0b7962f7d8bb99092d594a4f4731be3f5d9b8))
* buglist ([52ae5fe](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/52ae5fe961aab079d458e732e7c4a73f16d73dee))
* buglist ([0c6479a](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/0c6479a0d0b9294c09fdd85878ed697d4303913f))
* catagory ([23c265f](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/23c265f8f33d4ee2d3203ed5a6b8240687dde52c))
* category ([f414656](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/f41465617194f1927139a0aeefa69e0eaf6a12f7))
* category ([6751e77](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/6751e775b5eef8ba07300fc268b5dd55d0631df4))
* clear regionauth ([cdebbf6](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/cdebbf6aa2d937d311f3267cf56e35530c18e708))
* components ([0637c66](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/0637c66d1b3e8f01f64496c16ecf0c1b70d289be))
* copy ([64ebf25](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/64ebf25ac3443c27b891bd3f01bad7f051585cca))
* crowd_marking ([fbb6ef9](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/fbb6ef9dcae742937a6eb009b891eb40d38438ab))
* decorate ([3051f38](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/3051f381a6d4d01b422fcfc9a33d702ebc5d956e))
* **decoration:** 优化PC装修 ([7fc3058](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/7fc3058f4fb6045edb28a3b3de14581b25207617))
* **decoration:** stabilize preview iframe height ([043b24b](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/043b24b466647eb64fa198b8c8ee92e1c662870f))
* distributor_id ([567bf45](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/567bf45ac6167da0374aa277f944302f100bdd15))
* **ECX-7542:** imageSpec ([99486fd](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/99486fd08302c9f3b69a0f2859a4d624be327314))
* eCX-7560 aftersale ([7aeb575](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/7aeb5758c5f03cc982476df0b6206ab18b91c793))
* **ECX-7560:** fixAftersale ([d835c64](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/d835c64af9394afba697719c5661eee61fcfbc3c))
* **ECX-7591:** menu ([7ffbe45](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/7ffbe45af1ebcf46883ebfd82a49dd93a43fdb63))
* **ECX-7658:** buttonStyle ([b18055c](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/b18055c460238c710bb5f5efeb3a6a06e2144244))
* **ECX-7661:** menuBtn ([95c3ccb](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/95c3ccb82a724d155ebc022d45628cfe53314fb6))
* **ECX-7668:** position ([def0968](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/def0968cfb1a7086b387646f0728e1fdaf4aea65))
* **ECX-7673:** memberDiscount ([6f64a5a](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/6f64a5a55a959a6aa7f7d69a569750b7013ead2f))
* **ECX-7677:** hide ([6aff2f2](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/6aff2f237da82246d79c61c34741228aa70477d8))
* **ECX-7679:** uploadPic ([89e3c1e](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/89e3c1ea055a6a5e69f53c66200cbeb3430368d1))
* **ECX-7688:** source edit item_source ([9e856b9](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/9e856b96adbc119edcf792cc19c8ce7bf58e710d))
* eCX-7701:hide membersetting ([905fa0c](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/905fa0c6d27cc49ec341f57cc7a07ba228768eec))
* **ECX-7707:** supplier ([e5364cb](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/e5364cb004f80b5e3bec303095609404d311b1e7))
* **ECX-7710:** 模板店铺-添加状态筛选 ([6e1f26e](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/6e1f26eec089fa8700bdb3b1d0d09050bb7b5533))
* **ECX-7710:** 自定义页-添加启/禁用筛选 ([68feff7](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/68feff730427b47a7ee13038535e8f95cabf9e03))
* eCX-7721 ([141a96c](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/141a96c6794f43c91c7eb2055c16264d5ba2d604))
* eCX-7721 ([038fee1](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/038fee1990268a2f7769e2f72999308843da9b96))
* eCX-7721 刷新token ([0a54b15](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/0a54b15c09623dfb5d83c24c09f7aca6c1bc2fe4))
* **ECX-7725:** 白名单 ([a6ffc7f](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/a6ffc7f5c90053f93ddec8dd5457ae613c50be9d))
* **ECX-7726:** 不设置等级传控 ([f414fd6](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/f414fd6aa9b9fdf9dc44882a950aa2272de1ddde))
* eCX-7753图片选择\&供应商列表 ([3b3a695](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/3b3a695aa85574b7df9e3c400106e42357f4c5ab))
* **ECX-7761:** 素材库管理列表支持多选 ([2a58e0a](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/2a58e0acd624c6dce1fee3a578e5dd94b1af0f95))
* **ECX-7769:** zititips ([5843df9](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/5843df93faaad3e1a833574806c5fcd8032ee030))
* **ECX-7770:** 修改自提点 ([229472a](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/229472a83dd2fcbcbc7e04eebd8928324c620f3c))
* eCX-7773 ([0ed0e20](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/0ed0e204c4122e52597badb0a8fef40c951b0602))
* **ECX-7774:** export ([0275da5](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/0275da55420946ab445fb1c161d1cab6abcbacec))
* eCX-7781参数处理 ([5e90107](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/5e90107a0d3b2a57776bac0f1a2e7c871e377382))
* **ECX-7792:** pic-show ([ef78994](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/ef789940538c6fbfc7da4dff6bc308b2af1c0546))
* **ECX-7793:** 分类处理 ([ef6664c](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/ef6664c291d665fbf44992af1ac2f16d75cdf988))
* **ECX-7793:** category ([23dfba3](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/23dfba3f8003ede225070e472bd05d00d7841a2f))
* **ECX-7796:** category-width ([9b16cf3](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/9b16cf38ec64bfbb87796150ec4fd3b25bd478e8))
* **ECX-7797:** setting-menus-show ([3dbac1a](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/3dbac1afc8b068daba9f916d57decafc25494d01))
* **ECX-7811:** delete-btn ([b37c34f](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/b37c34fb0bb84067c503c9fb78bf60214b03d108))
* eCX-7894隐藏扫码 ([0ffbfb3](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/0ffbfb389179cf5fdc0ade8a15d4ac94a66a16f0))
* **ECX-8142:** 商品参数管理新增/编辑时添加参数值功能可用 ([82cb7fb](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/82cb7fb0ca92144663f9d5d20c1ad3b0fc27b536))
* eCX-8279 pc模版状态 ([9cf1a7e](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/9cf1a7e01f9dde5ad19ee33f07afe65c3eb08e21))
* **ECX-8289:** 保存API权限只传shopmenu_id\&apis ([5126e1c](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/5126e1c4dfc8f8884fb24f51aa6ead274b84a42a))
* eCX-8320绑定oms 只有供应商端能进行发货 ([a061792](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/a06179212f1666dd741863bd4d871d4cbdb4fb19))
* eCX-8511 ([9d72d99](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/9d72d99f9ce1557ca24b6af2662966b3da6ab47a))
* eCX-8637:新增/编辑添加supplier_name ([9b31eb5](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/9b31eb5810a6c5ba15c4511a7aa0e65056c15009))
* eCX-8701:删除重复\&翻译 ([331689a](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/331689ab7beadbd0fe05209117895656d9a39073))
* eCX-8711编辑商品没有返回到列表 ([a78d019](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/a78d019213a480a82ca3aff5568639209a47374d))
* eCX-8738 调整参数类型为string ([f7284d4](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/f7284d47847c87472e5406df82434edc9526d282))
* eCX-8745支付默认全部收起 ([afb77f3](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/afb77f3b57d5ac2b9d2e0ccac5e7d65cf2d693ef))
* eCX-8756热区默认纵向 ([bcd88a2](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/bcd88a23386e24473c523e51a6f518db9cf7950f))
* error ([d4f0be6](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/d4f0be6a2a174a950a2e050edeb2f6cb5178e194))
* finder分页 ([0a66d61](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/0a66d61500b5db042bcae74ee8f186cc85cdebdb))
* fix ([b624515](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/b624515a6f24efee9ad972e915b376629d4d7c29))
* Fix header hot zone content ([7874f97](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/7874f97f6535aa7d88de329d490dfe7757e06b7b))
* fixbuf ([78584e2](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/78584e272f89ec0aeaa3a5cfb89bf48e839e48a2))
* fixStyle ([33d0f93](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/33d0f930f152ae87955de9b67bdda0ecbdbc177b))
* goodsRouter ([10bef36](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/10bef36f21d7d8d3a6305b3f519b3c9bac0db31a))
* i18i ([8fe8bac](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/8fe8bac4128697bf8d791b3846fcdcdb19b33a5f))
* i18n ([9ec8a8e](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/9ec8a8ea21ec94c90bbecfb8a9f1f2519f87beb4))
* i18n ([e68ff99](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/e68ff99189bd619b5384d66755c51dafcd6c6aaa))
* **i18n:** 补齐门店与客服相关页面国际化 ([5cfda93](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/5cfda9359e25d62ad7ba0d7a7623e3f43a9c3878))
* **i18n:** 补全商户店铺页缺失词条并修复达达区块 isShow ([47432e4](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/47432e4994f553a372dd62044e68c44f2079fa86))
* **i18n:** 订单发货提示与供应商商品库存文案 ([772c3fe](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/772c3feeb81ca3f1fa113571dcce342f1c83c1ef))
* **i18n:** 发票开票状态枚举 i18nKey 与展示文案修复 ([9b8ace3](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/9b8ace3bcbfabe7bbd837ea7627312f5b2de2655))
* **i18n:** 清理 en/ar 语言包中的中文占位 ([0c70e04](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/0c70e04794ab38fd085d212dc8c3bc30bb50dcce))
* **i18n:** ECX-8097 阿拉伯语 RTL 样式与销售分类表单展示修复 ([5ad9f66](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/5ad9f660e4d18afd808af0e766672342af6adfb1))
* icon ([d802921](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/d8029215812fd595d99143cc7e411fdc6988ffb2))
* icon ([7840c16](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/7840c168ca97b673b3642dac1bacac2075796947))
* iconfont ([78db65b](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/78db65b22517e38ff257aec8561f7619c8a900b8))
* image_url ([b30b686](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/b30b6865595a5548622fc1cbfd1b85f32d1a1837))
* invoiceStatus ([4efdcb3](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/4efdcb3f149236692972fc63d67a66f204e1a26a))
* kjl-分类参数 ([dbeac04](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/dbeac043a3893a5611306c722a0805112aa141df))
* kjl-管理分类还原严格模式 ([8e1b983](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/8e1b983a0671efc2cfd3f4c1e9c9ca0cdf00fd63))
* kjlItmes ([6f078b6](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/6f078b6dfa70af012257c3166550be04b349ae41))
* kjlsetting ([267990f](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/267990faf95af137677d6ef49279d4e892be07f6))
* kujiale ([11094eb](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/11094ebadd0f64b436fda6b6f65bdb1cf6a3b4eb))
* kujiale-pathSetting ([10337d8](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/10337d8cb21eff5a76ee14e45f4b0d503afdeb0f))
* kuweile ([8a05792](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/8a05792d603527fde3bd7dc42ab9b761eb11d3b3))
* licenseLogo ([aea6e12](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/aea6e1254e5206ea72e0ff97f9b7bca638658ff4))
* link ([32eadab](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/32eadabed44bef5faf6349d70272e98bfa735950))
* liveroom ([dddf6a2](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/dddf6a2dff063cccc67b363f978c73983fc13e7d))
* **login:** 解决账号无访问权限路由跳转到登录页 ([2e18127](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/2e18127c376da3740be3b94c89d33b94196ad04f))
* **marketing:** 活动列表路由监听兼容返回键与重复导航 ([5690dab](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/5690dabaf6698ef3ad29328c3ebd8604fb0717fb))
* **marketing:** 内购活动从商品页返回列表时刷新 Finder ([f848368](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/f848368fcfd6d4ba17557d215da8914a55ffd7aa))
* member-list ([3ffbb92](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/3ffbb92e456ac5f2e89aed208869d35f0914489a))
* memberlist ([280444e](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/280444ecac977076e75279251a41f3c5130d759f))
* **members:** 添加储值记录 ([ed19df9](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/ed19df92c42bf13d7ce0c009f8aaf9628e2b4f56))
* menus rename ([3d3d15c](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/3d3d15c5eb987c221c06e4868b39c003b8600961))
* **merchant/store:** 是否展示导购默认关闭并修正接口回填 ([e332714](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/e33271456fb8ccd6b83e4fd7145fcb3833ed08d9))
* merge ([822d208](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/822d2088e525355c42780a45fa80edbea04772c1))
* **order:** 企业购订单列表复制按钮改用 Clipboard API ([b6c7190](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/b6c7190f5c8abf107d0e67bf8a5b4267932c6882))
* picker-store status ([61e3e41](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/61e3e41ad37c743617eb5e3e96dde4df620ea5b6))
* pointshop richTextEditor ([07a26b1](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/07a26b138dbc7c220a4217ebd394e360ffe207c2))
* remove memberlist ([1eab84d](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/1eab84de45cfdc44ca3fc7c92885c4f77c761b36))
* repair specification edit ([b21a43f](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/b21a43f94e60e3441f573714ec762f38502fea9f))
* Request content repair ([b6627b7](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/b6627b75dd7d113f964e336852b2de8480d7f5f9))
* request replace ([bcdc695](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/bcdc6952ec91cf2255ab3cdd75ee5cbec02ac28b))
* router ([59c1691](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/59c1691a951c9480f5e0c5f010aa6da2c4d78ebb))
* sale_category ([a6fe563](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/a6fe563f787a80174b474469b5e0fdd0bd94c681))
* **scope:** 多语言 ([22b9bfc](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/22b9bfc53495d53756c0109ac3842cd2b4737847))
* **scope:** 修复翻译问题 ([c179470](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/c17947047e0cd36b00c6b3bae30ade37b488ec27))
* **scope:** 修复i18n ([d1c62fb](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/d1c62fb23f05b2f461bd65507e2b08319992cf8e))
* **scope:** i18n translate ([bcc69fc](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/bcc69fcb4ea0ab91ae3b862ef3f4f1e94858248c))
* **scope:** m ([a9f3757](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/a9f3757bd0c9ab73b36d82d7b3681d867f29e7bc))
* **scope:** update package.json ([f51402a](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/f51402a8b69f7dad1897c0d991b75b8c75ffce05))
* sms-setting ([67f3e5a](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/67f3e5a7debeeb708050dcdd7750e64c6ae2a5e1))
* **sp-picker:** 弹窗标题对 config.title 做 i18n 翻译 ([9af893e](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/9af893e41cb11dd799717f6e1270b54c38edaa16))
* **SpDialogPlus title:** 修复SpDialogPlus title不显示问题 ([1561a81](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/1561a817a61a7f0a2aec4f2f9c535de2f11f4469))
* store ([6e7809c](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/6e7809cf5d86e031881643a163332ca2179159b5))
* supplier ([5958144](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/5958144110fc010bd33028329da2d0e883862b4c))
* supplier router ([74c917c](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/74c917c9ec703cfe78aad9702b25a3f9b2339793))
* supplierSearch ([edda1f4](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/edda1f47a523776a9a365eb1f74443bc6e9f9cf1))
* template ([d16b01f](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/d16b01fe7c0ae672572344c5b012041fe6024e73))
* templateName ([2338e4d](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/2338e4d8424bf5c26aed69bb769dfa6e5bbea152))
* Temporarily comment out the crowd settings ([b335d9a](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/b335d9a055e9bb04f07fa2b4a4e4ef2df30b6f19))
* text maxlength ([9d042ab](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/9d042ab8bef9faa6419e39298a6080b37222f39f))
* tokenrefrsh ([6ce8cdb](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/6ce8cdb138c40bf3ce490b8ef1d750031bb0e025))
* upload ([ea8cebb](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/ea8cebb0a9b41abb5d0ae8664af7c2190534a499))
* vip_grade_ids ([65385a0](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/65385a03724e9b7f9a93e70d4c95ac529d51ef0f))
* wgts ([5545f2e](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/5545f2e36d43113a324b307bc64a56729ed9a51b))
* wgts ([3707103](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/37071036f84db1ba2d169e38ea71419fd0d2e0fd))
* wgts ([3fae8b3](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/3fae8b3255e94796039ee0d7599afe8cb1decc2b))
* wgts Classification accessory scene differentiation ([8818e55](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/8818e553c41b8024511c3d3d1aa4b03fca3fa892))
* wgts content ([368bde1](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/368bde123c47c3763c939fdfde95e3dda2443087))
* wgts fix did ([072a68c](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/072a68c1f05f6302d52db2b0d23c2df6f3e43c04))

## [4.1.0](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v4.0.1...v4.1.0) (2025-12-09)


### Bug Fixes

* **7484:** valid Store ([ce6f095](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/ce6f0953088c21e91ca4d5c56128538859b3f9cc))
* **7512:** delete App - Points Mall ([216a78a](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/216a78aa9078c26d64a556f13e170162ed27cbb8))
* ar-dropdown-ui ([07518dc](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/07518dca82db63b577ff266478bcc8f0f009c564))
* article\&icon ([d757dcd](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/d757dcdb90d3e3f1740600d0551ffd194ff5b627))
* autocomplete ([f8a4ed8](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/f8a4ed871233a83f99ef546f43877935c89312bb))
* content\&icon ([3a72650](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/3a726509b009e5ca22fef6b873b2bf7eb21b2e27))
* coupon detail ([7022913](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/7022913b8e5426e1f8f9b893df50bbedddcf2b86))
* delete coupoon ([01d6990](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/01d6990700a68bc5a1c4ead565024c59753b3c71))
* delete user-version ([74186cf](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/74186cf995936fb228403bd5cf4bf50f5365dcd4))
* delivery ([075a2c5](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/075a2c5e011be9dcacfc48551af7cdeb403c901d))
* distributorself ([abb5968](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/abb596850e1e8b03dd480889a2131066fd841058))
* **ECX-7468:** sku ([b4e35e9](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/b4e35e9941863e281b2ae17349b3fe024521a032))
* **ECX-7520:** switch ([dea0038](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/dea00388b93cbbd52c29034d1aff3871df17f7fd))
* **ECX-7536:** cost_price is required ([7eeedb9](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/7eeedb9f1661df6a5fc49f7a4c55392ccae5fca3))
* **ECX-7537:** coupon delete tips ([3aba4eb](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/3aba4eb4a6048e0ceb8f009571a3dc8abba25f46))
* **ECX-7538:** coupon Mannage ([ad0d43a](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/ad0d43a6bee173988a1c29447ce2b35c1fd4bf0f))
* **Fixbug:** fixbug ([6436ad1](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/6436ad1a16310195b06ae3b28b4d439eec5549c2))
* goback ([1c78d54](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/1c78d54c607e6a85ccda0c6a52d770f7acddcf4b))
* i18n ([337516d](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/337516dc7881e4f2875acfd02d378a2f34877766))
* i18n-style ([1cd3fdf](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/1cd3fdf4742dd1d9d6bf3ae70c83ebbde33a85fb))
* icon ([9155afa](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/9155afad7e0030645e611ab1a515fb941c88d177))
* loginPage ([16ca70b](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/16ca70ba79fac11cea6e4d1da198d52e9194c18d))
* map-setting ([f0803f1](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/f0803f1a031bb021e3da9c72a9ca9b69be96ecee))
* **package:** update package ([182f3b8](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/182f3b8abdb1ecd2e7830d814f2478d2f466880b))
* scoped ([e2f060b](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/e2f060ba98403118bd56fba3420358ddcfd726c8))
* skuSelector btnslot ([cbcf4e8](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/cbcf4e833e6bc2d92952b0876d9cc5296dadeb55))
* template reset ([22276ae](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/22276aeb1e848c271d04a6dbbf09cd8ca311daf5))
* translate ([e7989ee](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/e7989ee21d09a3b23ad8b707cf0f57d190b782ed))
* utils ([2e064de](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/2e064de67d95174d0ad8dada43c9b616de3dd4a8))

### [4.0.1](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v4.0.0...v4.0.1) (2025-12-02)


### Bug Fixes

* global Multilingual Attribute Settings ([95663bc](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/95663bc8a40fc2ca46bd66c24acbbcc8c4e659c5))
* language ([ecc0651](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/ecc0651d667c0ddd8533deee84d174cc0076fd57))
* webpack-auto-i18n-plugin version ([a495f4c](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/a495f4c471105d5bc3c2f350ddf5bd12c35c8b04))

## [4.0.0](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.26.0...v4.0.0) (2025-11-19)


### Bug Fixes

* 处方药未显示 ([c4962be](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/c4962be34e6e439811e30c8bda1b163102d83163))
* 调整字数大学 ([1b6acda](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/1b6acda4d8ac1b845890f05d1334fb3543e687e2))
* 翻译 ([aec3bd9](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/aec3bd99a5fd4f4b0e6654340a3aa9906a3f4018))
* 更新翻译文件 ([8a4c17d](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/8a4c17d957de64010f35134b3ab942bee4f66e9f))
* 供应状态可售不显示 ([786f0e4](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/786f0e4a333b81359761c73edc5ecafcca0b646d))
* 商品导出 ([7f8a433](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/7f8a433e3c614576c84f195c09a6132b47ba9036))
* 添加开票设置路由 ([cffe2a8](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/cffe2a83a8b5858ccda2a82b3366153fe0948573))
* 修改积分商品导出\&供应商商品显示删除按钮 ([99cc1f8](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/99cc1f82d2a6d6266d7bf4e515c1d825ec4a9593))
* 针对英文内容样式进行一些优化 ([b14fb79](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/b14fb7996fb5a6a25462c891285661ab25d6010e))
* **custom:** 商品名称字数100 ([8bec50b](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/8bec50b8b2a61e992b98d579929bc759e2bf8203))
* **custom:** 制定商品 ([411d8a0](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/411d8a0b2ebb29d0be80abaea00288114aec6981))
* **docker:** docker ([1b93dcf](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/1b93dcfb1a0e1a1ec929171ea70991bacdb59229))
* **dockerfile-atlas:** dockerfile-atlas ([84e12b7](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/84e12b7f2e82e561d13710decb5fc9440af20830))
* **ECX-7173:** 供应商-审核中/审核通过/可销售不显示删除按钮 ([5119a5b](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/5119a5b96deca842e32d28262ae2db3d2fbc7af6))
* eCX-7447接口有空格 ([200a4c0](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/200a4c06a7daef9d2a3ceb07b46aef7e0be17c86))
* eCX-7450 ([2cff85e](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/2cff85ed75b230579b8e747236667edb4c8f7dcf))
* **ECX-7452:** 返回上一页刷新 ([0797f8d](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/0797f8d54f2cb0bc9a4dd9347769e8bac3f39dec))
* **ECX-7454:** 修复删除最后一页数据有问题 ([c755395](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/c75539520cd53cfd544eefe6720c9fdb721de1a8))
* **fix:** 登录页改造 ([a7d0743](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/a7d0743522f763523b79e78e86f5590d429007bb))
* **fix:** 更新环境变量 ([1624ffc](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/1624ffc1c10a84cc4352f684e6e2bd9d5d2ad3ef))
* **fix:** build ([94aecd6](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/94aecd69a86af3cc610171a75871a02efd30c110))
* **fix:** build ([c4acf8c](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/c4acf8ca613d29b38ec0a5d9c33a81dc45959db6))
* **header:** 添加产品名称 ([d61f104](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/d61f10403b03f600e800cc85740d0b596fad68a5))
* **header:** change password ([9573d44](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/9573d442adeb10da86fe30da0c07041b8a5c0384))
* **package-lock.json:** package-lock.json ([4c44f26](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/4c44f26872cc4b12191a3f58bfca7267af3365ad))
* **package:** 修改package.json ([80ce5b4](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/80ce5b47bcbd364d9b5d5623d58f4e6cf4507ac0))
* **scope:** 更新主题色 ([ae84964](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/ae84964df02eba7c2449abfda130f4b3942b1ff0))
* **scope:** 修改logo ([f459520](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/f45952081d23876cee385bbca82cc9fdf94a307d))
* **scope:** logo ([0efad03](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/0efad03560838d4e250264e659aa2b8fd9216ad9))
* **scope:** update dockerfile ([cdf19a1](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/cdf19a18237f59f983d833fa6385b5712acd7384))
* **setting:** 短信服务Tab切换白屏 ([ae2a6c6](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/ae2a6c6f2e2218e688f9c7a8a13282f02accf3ac))
* sp-form的label-position支持外部传入自定义 ([f65311b](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/f65311b50b30c3ecc0a75f3711ca39f0e0881656))

## [3.26.0](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.25.0...v3.26.0) (2025-11-03)

## [3.25.0](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.22.0...v3.25.0) (2025-11-03)


### Features

* 部分还原 ([40f65d2](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/40f65d2cc5ab4de757a64a93395555dd660408c0))
* 导出发票订单改动 ([24af97a](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/24af97a0776a7da0b968765f3e5b72ab5c29aa16))
* 店铺隔离 ([45da49d](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/45da49d83cfd3be4819a8d6805ddaaeec7a00796))
* 店铺隔离 ([5f58a22](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/5f58a22577332d49b0ebbb6bea5d423b6082f605))
* 店铺隔离配置 ([dbd23c5](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/dbd23c5dc95c6092f0589b2e3079477eb44cd264))
* 订单详情更新导购信息 ([63edb8c](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/63edb8c9946a63031fe9d5346261da976cfbf480))
* 订单详情开启达摩隐藏获得积分 ([0c4d4f2](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/0c4d4f2758b86d4dfca70f5e692b823d1e8b5d80))
* 订单隐藏配送状态和配送费 ([c759e09](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/c759e093a710f2ddc9e6b42c52447b57c1a57bb0))
* 发票详情增加税率和规格 ([23b993e](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/23b993ebc77dad9363ed45f341ee6d8d88c9fcdf))
* 更新店铺规则 ([44d5f1e](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/44d5f1e3c9e0eb548d585d01220e117dbd5c953a))
* 更新订单列表展示 ([40cef01](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/40cef01fe7a827fee78c5b60f807306876ecbb4a))
* 更新订单筛选开票状态 ([d6123f6](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/d6123f66c32884977699df5adaca79e28b9203ed))
* 更新订单字段 ([d50b34d](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/d50b34da758dbc81786fe9f59f976ff5b147177d))
* 更新积分抵扣运费 ([86e33bb](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/86e33bbc6be595c280d7bf74abdab47c801356d2))
* 更新积分商城富文本展示 ([cad0f41](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/cad0f41103ac55fbc66811b7f0cb3f0d197f6b1d))
* 更新积分商城富文本展示 ([4548bcb](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/4548bcba0da9732c5f19dfe648793d946ae33bd8))
* 更新进店规则样式 ([183b18f](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/183b18ff699d927e079fc37d44cc10ba1ba4f73e))
* 更新千人千码配置 ([04de978](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/04de978f1f25767b5722f74b636efc7cdd1d0ef4))
* 更新千人千码配置 ([174d6c5](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/174d6c50dd82910788b9ab21520f72d4774e50a1))
* 更新商品同步 ([04db30f](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/04db30f22a4ba1249ab42e73a1c79fe9574ae21e))
* 更新申请运费字段 ([ea68618](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/ea686186e9967c9dc96b141534d00b084b4010f2))
* 更新详情按钮 ([05fd6d0](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/05fd6d09f4075b461e88f575975b9f8d86466048))
* 更新选择搜索页面id ([ddd01b7](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/ddd01b77a71f892a76fbc0bec8a9aa73ae074c66))
* 更新选择搜索页面id ([f086071](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/f086071a21c2cba6014ac4b5bfdf81f526bd082a))
* 更新config配置 ([b85091b](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/b85091b304e5cd7c83e72e4c5d9c9ca91bcbc26d))
* 更新picker-good样式 ([6879ec2](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/6879ec29e8684e810943c733701c7fa140e181c4))
* 更新picker-good样式 ([f49ca72](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/f49ca72294eeb2ce3857a262fa2e89a7da8b2296))
* 规格计算 ([dc73053](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/dc730536318f0f4430b93f481c5bea77539d5b71))
* 还原会员等级改动 ([d889c1e](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/d889c1e328d0edc442c11a2a6a362519eb7afbe2))
* 会员等级说明改成富文本 ([6102683](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/6102683fa5c5fa4f1a182d9a223dd3d0f644266c))
* 会员等级说明改成富文本 ([73333b1](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/73333b1c7d1b73e24f06bf1da2b8cb21f3312b4e))
* 会员详情改动 ([1d2f3a2](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/1d2f3a2b1e62aa1f56b28732caf0ac66a917f4de))
* 积分订单增加字段,门店商品管理增加loading ([77fea30](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/77fea307efb64747ba1fa30f7d595cfee428f7e1))
* 监控页面改动 ([e2865f3](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/e2865f33dd27fdf62d8392d97771f900f61bdb4b))
* 配置查看更新跳转地址 ([864189c](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/864189cf6d41e69f851826f34d622f5df9ea0dec))
* 配置查看更新跳转地址 ([b3002e5](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/b3002e5bb178eb2fa634102a865070bbd611dab0))
* 千人千码pc端合并 ([4563945](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/4563945f82771c70791ec132c10e1873d04c6b36))
* 申请售后增加运费项 ([391aa1c](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/391aa1c31d7a0431118676989a93f74b77257d1e))
* 售后订单聚水潭改动 ([6907efa](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/6907efa340315e6840ce4167d71a1276feeb1fac))
* 淘宝同步优化 ([560e895](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/560e8954b6ddb24103855590204a3bd23db3f424))
* 淘宝增量改动 ([a8f157f](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/a8f157f85c0418714dbbcbcebcb1124f4268f082))
* 淘宝增量需求 ([b7f1209](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/b7f12091cc94b671371d199246deedae7825be43))
* 文案改动 ([b10bfdf](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/b10bfdf61981e85d9723b3740246821246f5f71b))
* 新增进店规则 ([ceeda3f](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/ceeda3f139ab4f12408cd9f74bf1a3c685865714))
* 新增pickerlink值为search ([7cbeb38](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/7cbeb387de9967eebdd6d0465bb1c96a286fc0ff))
* 新增pickerlink值为search ([bc0fcf2](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/bc0fcf2f5210fb02fad9792e5fce6f3ad40ccdc5))
* 修复会员接入达摩显示,单规格发货时间bug ([0dd9c58](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/0dd9c58eabd62a72ea8e84baa3ed22f3ea818dc9))
* 修复会员接入达摩显示,单规格发货时间bug ([550cda7](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/550cda7a7ae247a695754ba5b005c549dd667b04))
* 修改打包配置 ([03f90b3](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/03f90b33910489ce4010fd99861352c8e6f554cc))
* 修改打包配置 ([8239b82](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/8239b8229d0d4280f7f5fa8bd8d61b9a39797987))
* 修改打包配置 ([be6e4d1](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/be6e4d18163dac1bef0bf73484b6bff8f8e235fc))
* 修改装修样式和商品详情样式 ([cf89ffd](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/cf89ffda25b798a66b8e926c900c88073e1f509e))
* 修改装修样式和商品详情样式 ([ae4edfc](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/ae4edfce74a7f6216f199fd44f7ef7fe92473e94))
* 隐藏淘宝同步商品入口 ([72ff284](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/72ff284c86f8329c0834850e8b7ee491ea5a6c21))
* 优惠券增加详情页面 ([d6de0ed](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/d6de0edbc43af70e17ae10abf241e89ce2cd7681))
* 增加全局的多语言字段,支持finder插件参数 ([4538d8c](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/4538d8c9816ea1c3b49519db14d2a4cc03c091f4))
* 增加全选逻辑 ([c7c05a8](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/c7c05a8e84923fb80a59fceed5e0796d3857c37e))
* 装修优化 ([c350229](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/c3502292548f0292f7d0e221b260a12a79fdea00))
* 装修优化 ([6a6cd7f](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/6a6cd7f8883c22aa451fd9eb06babdd25f20b3ca))
* 追加 ([6bb7889](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/6bb78897715efb4dc3b8ccf7603114ad4651f3c9))
* merge language ([e3edd94](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/e3edd94716fe7c539c48432837df76e6b71d634e))
* picker-goods改动 ([f72ecec](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/f72ececd3c928f1738f7306e8ee72f6e1b66e3d9))
* pickerpath增加客服 ([43894ed](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/43894ed523b7c53e3a6e63ca882a375d02df042b))
* pickerpath增加客服 ([3471bc2](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/3471bc2344cefffeefcdad364d5a73bfe093e269))
* pickerpath增加客服 ([02335f7](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/02335f7b093929f2372d5dcf3825d2e3aa7e0f68))


### Bug Fixes

* 1015bug修复 ([af73d73](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/af73d732a6b07d79ae8978e39ac8ad2f8ca532a4))
* **菜单数据多语言适配:** 菜单数据多语言适配 ([5c825d5](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/5c825d5e72019c252de47065924e5d4939defd0f))
* 导入 ([47f816b](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/47f816beb8bb9701adb4ea3d2ca5b3d90bf7c78b))
* 店铺商品-状态查询 ([3cf2a01](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/3cf2a010479bdc6f990b1df1cd5b62b1919cc86d))
* 调整 ([93243b6](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/93243b68b2ac99eccb8488d9b5f52b01f5b1ac8d))
* 订单列表增加导购选项 ([53f051f](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/53f051f2a0a4895fe849f68a7721b9a22e1d7997))
* 发票权限调整 ([9bc232b](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/9bc232b12951c074307f38d2f6f57d11b1245a92))
* 分类删除icon丢失 ([a7238ae](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/a7238ae7c73bb7f14046b445ec8b06c55810ab74))
* 更新导入商品查询 ([3a8a693](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/3a8a693aa97c06e1b764af2a343b0c14e23978d0))
* 供应商商品删除按钮展示逻辑修改 ([aec7a1a](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/aec7a1a00786587e2d518e679fac4e90857f4e6e))
* 会员和模板改动 ([b0c87ff](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/b0c87ff672f3867100ae293429b13a51551fc1d5))
* 兼容 ([3202db1](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/3202db1b63722131cd369bf95623167b00afcb15))
* 进件菜单路由 ([2834182](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/2834182ef203703fcd494867091a7f331a7ff966))
* 开源需可 ([b728338](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/b728338025cd8be79a7b2670e02f11067a4e2307))
* 开源logo替换 ([a9625da](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/a9625daf02eff6d6c9979b4defb3f62d876f31d0))
* 删除无用的支付方式 ([bd506cf](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/bd506cf2cf6f442cc47b63873a78c2c3c9969041))
* 商品列表列表顺序修改 ([48ab7f8](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/48ab7f8c4adb6cc0abf6affd2452909f88e1af98))
* 商品详情视频兜底 ([5c86ac3](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/5c86ac337b8722d1a79495d35cd1d6a4e590eaf9))
* 商品详情视频兜底 ([185b144](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/185b14499f9f004679d85c89a99cb2cb7d312b1d))
* 商品详细兜底处理 ([38815a1](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/38815a1bb94dbfd1af95509953ed0a472d4d570e))
* 商品详细兜底处理 ([93d192b](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/93d192b268814ac1a8c686100c3e9660ec722962))
* 添加开源注释 ([54880de](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/54880de9412f2c3b764c364d41546cc206d7c677))
* 跳转 ([241b689](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/241b6898d911ed7a888a171f6ae0cdc3f27b6894))
* 同步店铺进店规则 ([f0057fa](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/f0057fa0397a459d388fe33bb8e85e95930ccf06))
* 退款支持运费输入0 ([a674083](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/a674083352fe3254d4dda0c779fe04b94dfa7274))
* 修复订单列表导购显示 ([1670e7e](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/1670e7e71deaabe785fd61cf61adf56661309b10))
* 修复订单详情运费展示错误 ([d1fbbcf](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/d1fbbcf8fe6b98f492a290e2c3b5dd962b4492f2))
* 修复分类 ([21d3052](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/21d3052a8731cdbd44912ae9f5963a25b324c14f))
* 修复规格编辑 ([4448f93](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/4448f93f0dff1eb7a1d290b54fcf1245a16fabc9))
* 修复规格错误 ([6900888](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/69008880592d1718f20da271283b07c8f878560f))
* 修复规格错误 ([ed4c457](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/ed4c457889c98f356100b1097884e6513e558a2f))
* 修复规格属性展示错误 ([bcb13d2](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/bcb13d27ba2d131e29e289f3cabb06b2aac45c30))
* 修复规格文案不显示 ([ba96909](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/ba969098c82345588d5be7b73928bbfbe2c2d77e))
* 修复规格展示多余 ([376b625](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/376b625c06c634003f5f715971eb335e29a02048))
* 修复后台路由问题 ([6448f9e](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/6448f9e632b89c5e07d37d1731caede7708905e2))
* 修复后台bug ([186ee71](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/186ee71ceaa8942c352f417a567c60ed6af88c48))
* 修复后台bug ([92882b2](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/92882b2558fb9edbc680f6ebe6a94ffcd0e35790))
* 修复会员背景图无法编辑 ([17cf457](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/17cf45733e4261e8007149a0df8a8fc104854f06))
* 修复会员背景图无法编辑 ([ae09782](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/ae097829e44b58cb8c8e9fe2a6be22a27db6958b))
* 修复会员等级保存错误 ([c22b13e](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/c22b13e488f2c0ceb810ba02af759d050434d93d))
* 修复会员等级无法选择背景图 ([8f71052](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/8f710522e65b9b9073ce7b6ea77ed1f3b2e0075f))
* **修复会员注销保存按钮:** 修复会员注销保存按钮 ([fa8731e](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/fa8731e8bcc8f51ba1e729ebd412a24b8c6ce102))
* 修复积分bug ([fec39f2](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/fec39f2ef6f7c7b8127ffb7263fdd1d1d2535305))
* 修复积分bug ([4cd0786](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/4cd078678ec72fad3f50fdb94ce0e6de0efd59d5))
* 修复取值错误 ([77855b8](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/77855b83b1f7f66bb48225e90317483b41449c2d))
* 修复取值错误 ([df7b51c](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/df7b51c83a6f45f85d5eac9e5698702a5ebdae4b))
* 修复淘宝商品同步bug ([31a1944](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/31a19444ddf759791ae2aed9740416d31f2f7003))
* 修复淘宝bug ([eb2cc59](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/eb2cc59fd9d1a60ed7b3327c069ec7f45850a6c7))
* 修复选择页面错误 ([05ac9c0](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/05ac9c0d8fc3e3ae1abca9e02cf9521bc92924d7))
* 修复一些标品的问题 ([8ec9324](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/8ec932496c917a191d529408c14acbe4fbdcb5e2))
* 修改打包配置 ([c3e79e6](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/c3e79e68e342053dec02ba25e19f2b0f5a8399c0))
* 修改供应商路由 ([586655b](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/586655bb1f679b8f014e42712a4710c4497cabb1))
* 修改装修bug ([6cca07a](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/6cca07a5a9ab3afb8f2110c129b88c268dc5cf96))
* 修改装修bug ([76801d4](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/76801d49f1e86aeec37bd328f7613c9309564bce))
* 修改dockerfile ([e725a7c](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/e725a7ccc812f0a54ff476e114072b967de0a569))
* **页面装修:** 页面装修路径修改配置项 ([b088214](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/b088214e324dec59666bd3c71fe842f87edcf941))
* 医药商品审核状态恢复 ([a51dd32](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/a51dd32c56ea83f687ac401323cf696e872730a7))
* 英文模式-富文本-图片-上传按钮不显示 ([5de04fc](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/5de04fc79162f0f8615fe98f966ba253105d6546))
* 语言包 ([63d8142](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/63d81421124f305d426ce485289f14b1821bbf39))
* 运费总额增加积分抵扣 ([fe289cb](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/fe289cba0c8cc83d68c6b3d0d7a071ce5c84dc64))
* 支付开启-显示未开启 ([123fa0e](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/123fa0e565fe5f30087e8ca8b04fb838f60ecbc3))
* 重推开票,删除税率配置,装修商品显示积分 ([d1ca5ae](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/d1ca5ae29ead91cb885bb49ceac22977801cac87))
* bug ([e8e7a62](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/e8e7a6213f7b41ceb12d5175edd6cb2d0c4554fe))
* bug修复 ([de34121](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/de341213646706ad6ee1b167ad6718c924c9a604))
* bug修复 ([5d57b1a](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/5d57b1af9333c8ab51e912b626845a0158498137))
* bug修改 ([70ba29a](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/70ba29a84860918569ee09e9b12e5cab2808d5d4))
* **custom:** 按钮样式 ([a9c1c9f](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/a9c1c9f672ba07f8fc61653460b250f219ac8f90))
* **custom:** 订单列表页售后按钮 ([39daa75](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/39daa75fa9b26aa7aec6ff1900f689de375a786b))
* **custom:** 发票权限校验 ([0556b33](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/0556b33d5f29b70e1ff43ff6d1203dbc9ac3cd9f))
* **custom:** 分类页平铺展示 ([b27c74f](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/b27c74f758df666d898451db453a9ce29e24f4e7))
* **custom:** 供应商bug修改 ([87797f3](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/87797f3ff0ed6450527fa55f80d0f2688ffd5da8))
* **custom:** 会员自动化营销优化 ([36132a2](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/36132a2e1dbfd31928a6c4122bb8ffb0b1f52407))
* **custom:** 门店商品管理操作库存/sku列表分页不改变 ([2f7613d](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/2f7613d06a1a6616849b22173634c84c46db92f6))
* **custom:** 模板装修添加挂件id ([40e926c](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/40e926ccc4af2adc4797b951bd11220c62383c12))
* **custom:** 商品处方药兼容 ([13b2d19](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/13b2d1939d4ead9dd4bd7d032e4bd086fb00f936))
* **custom:** 商品管理增加供应商审核结果 ([28ae2e7](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/28ae2e7c9695eccb8d1980e24b520d86711991f8))
* **custom:** 上传文件bug ([496708d](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/496708da4fd027caa57fe7c04441cc134cd7d7ab))
* **custom:** 脱敏审核表单样式修改 ([15c42b9](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/15c42b903e54e64eefd1ef84552df243b38c3c2a))
* **custom:** 销售分类投放修复 ([e516ee3](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/e516ee339db42627679f82760210ab66e6671a7b))
* **custom:** 修复管理分类图片展示问题 ([2480f55](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/2480f55dcf4a04705b3deae559128209a00979df))
* **custom:** 修复模板操作按钮不显示 ([f349038](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/f3490383cbcc0703567b81e42a6743b4d90ca91a))
* **custom:** 修改提示文案 ([3e90f70](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/3e90f7097555d86a2af874c663ae0413f2af35f6))
* **custom:** 隐藏订单列表订单总金额（¥） ([93da435](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/93da435a2beb218c00f678c1c1f073e13e0fa063))
* **custom:** 优化多语言 ([4677986](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/467798637305608ec5f7689e9e212e1e29914b50))
* **custom:** 优化自动化营销配置页面 ([5ab9cfb](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/5ab9cfb1015d38d96c1d77815acf1bbe421e97a2))
* **custom:** bug ([d15d45e](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/d15d45e7ab379d40451da09294a084272503039b))
* **custom:** eCX-7026 ([bc48fa6](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/bc48fa6fec72fca487e0ad8d06bc769cd8c2cfac))
* **custom:** eCX-7026 ([b0d2c07](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/b0d2c0704a926d444e99f5c3d915e79f84f96ba2))
* **custom:** eCX-7059 ([0c35bdc](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/0c35bdc0ac68b48b497def51ac8473cd950add57))
* **custom:** eCX-7115 ([5daeae3](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/5daeae3b71b2a192343f4c25e773234cc2daaac0))
* **custom:** pc装修 ([7d54857](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/7d548573e6b9bcee9ee23e9348af1a49497da8c9))
* eCX-7168:供应商端-商品/库存导入 ([3dc7a4a](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/3dc7a4ad763757abac1c46a022d07170ba6f9bd2))
* **ECX-7214:** eCX-7214:分类不显示 ([c9d704c](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/c9d704cd7cc04401ae8daa0939992636b715d4b5))
* eCX-7245\ECX-7239\优惠券-投放 ([bf5e899](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/bf5e899f6a7dde1ff4135005317a15e0908004ca))
* **ECX-7360:** eCX-7360 ([638cc8b](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/638cc8bc696b441c9ba69ab5e5444ccfe97bc6ba))
* eCX-7365:跳转404 ([6270979](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/6270979e03cf728a68cb09cb77328f38bedf4e12))
* eCX-7378删除slot标签 ([3ba158f](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/3ba158fd03e57a81a5627ec8c9bcae980bc88868))
* eCX-7384:活动时间 ([d0fa596](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/d0fa5967a218fc373d55fb34cafc0c44913d0562))
* **ECX-7395/ECX-7420/ECX-7377/ECX-7418/ECX-7424:** bug修复 ([f3d1fe5](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/f3d1fe5e479cd9caf19d6f157298d42b4be69484))
* eCX-7411:弹框空白 ([ebe1a3f](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/ebe1a3f29f4d8bbaf100cbdeb04a0bfbcfb3e9df))
* eCX-7414:添加用户名 ([01a6230](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/01a6230dedead0abd12e36979b0c79b50d126180))
* **ECX-7418:** 导入 ([8256bb2](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/8256bb2bd28b5e652fbaba805dc932846d7a5ce1))
* **ECX-7438:** 软文列表搜索 ([ce6501d](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/ce6501d74a5dbfde84c435b87b48b557a5e44382))
* loading ([3ef6cbe](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/3ef6cbe769205c7ce67cfde54bc52a8373dd096a))
* **m:** 修复页面含有功能按钮权限时，路由注册bug ([9070d4f](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/9070d4f5f946ed9664ad84505e91030f77278467))
* **merge:** merge ([293fc6c](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/293fc6cde608a3ee6bd6689abf664a21daf1132c))
* ui调整 ([12a4c20](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/12a4c2075dd1a576af887576f3fa4b21c69753a0))
* **update package-lock.json:** update package-lock.json ([5185753](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/5185753efa370fd323c4dfce2bc87967379d70c2))
* **update package:** jugglingdb-nano ([2430f9b](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/2430f9b877df58deff04e2f0722292127b8f7041))
* **update package:** update package ([0d7f77b](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/0d7f77b3845c18a9c4e7aeeda56c2f7637bf977f))
* **update:** dockerfile ([2419277](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/2419277abc67a27bd009e4f242b8723b09284926))
* updatelang ([7e72648](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/7e7264850e984049afedbd9f25979ca29ed3401d))
* **update:** package-lock.json ([d02b6e3](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/d02b6e3ab7f75e3f0b32a63aad2517fbb49fc57c))
* **web端模板装修添加多语言标识:** web端模板装修添加多语言标识 ([f6c458f](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/f6c458f83d887815f66b02469aaa05ca3009ed00))

## [3.22.0](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.21.1...v3.22.0) (2025-07-11)


### Features

* 会员等级说明改成富文本 ([337e171](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/337e171cc07e14409665e8f6b7a8ac79056b07b7))


### Bug Fixes

* 多语言整合 ([9ad310d](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/9ad310d2dc0c006fd103c370392a8396cf33a4d5))
* 会员和模板改动 ([f981e7a](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/f981e7a501239fd1f2f1e90db2433d249e65b94e))
* 会员和模板改动 ([491fc3c](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/491fc3c9e5d6811cf46700df601ef5509714d5fe))
* 删除自营商品重复字段 ([38a2354](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/38a2354b9e889e51b3aca3a50fbdfa83764d5793))
* 删除自营商品重复字段 ([933c965](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/933c96538d23f9d8d097f0fffa80a0e5ed614e0e))
* 优化多语言 ([d1957a9](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/d1957a9f77815a3a9b6222c6f839943d780ad97a))
* bug ([57acad0](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/57acad09cc65f1ce3995f4abd81b7f96b8357e4c))
* icon ([090e4e5](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/090e4e579d92110531524d05d0d15b1275666369))
* updateicon ([4f20cb2](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/4f20cb211ac67f448f7a9056455907a0c8a09f2c))

### [3.21.1](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.21.0...v3.21.1) (2025-07-08)


### Features

*  移除抽奖依赖,注释组件使用 ([1a88f39](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/1a88f39fb3ade15400a73a8ed4ee7481b966c27f))
* 抽奖活动使用已上架优惠券 ([a41a982](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/a41a982bbb87370bf1d026fce5a87f43d2c02125))
* 抽奖配置隐藏区域字段 ([6657d18](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/6657d18e33feb61c6d1acc2084f89f15e1b2927a))
* 抽奖统计字段修改 ([5c16fe1](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/5c16fe13bdefcdc2d109258e1392b01386d060e2))
* 导出页面增加抽奖统计tab ([2a73231](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/2a7323154316c0bda3ac2bca77961bfb70f3ee07))
* 多语言 ([65819da](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/65819dad1dd25278a7fd288532f37a8d596c34aa))
* 更新统计表格 ([e9e9de6](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/e9e9de6df2f9e14080aac03c9b719824dd5673fc))
* 更新转盘路由 ([09e7612](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/09e761227592108267fdc6131a63d6067f964d10))
* 更新lock ([fb3bfc1](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/fb3bfc1b64ae6f68df9a18bc4ed3d653bfd87586))
* 更新lock文件 ([6aa97ca](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/6aa97ca6bfec6d4a210fc68f40eb38e19911d8f0))
* 修复展示 ([cb232d1](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/cb232d127a08f0376e333f9d929d0945d01fb956))
* 转盘改动 ([02b16aa](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/02b16aa454e900ce4cd6ff8547cfe836233d9650))
* 追加转盘改动 ([aff440c](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/aff440c2546e31b5848546e5e88e386fc0dc75b5))


### Bug Fixes

* 测试npm包缓存 ([0cbd9d9](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/0cbd9d9ccb0d0a8c9758829bff03c904de334ab0))
* 插件更新 ([e18accf](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/e18accf5a1b396366e5303ae8cd73c37a54c15fb))
* 抽奖记录文案 ([6737b46](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/6737b464f690cf5ffe2e6dd190e1312814b68850))
* 处理店铺端路由 ([96ec94c](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/96ec94c5febcc8e8d1ffeffea69b9c5c41981bf5))
* 店铺端路由整理 ([bee95c0](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/bee95c03abe7ea3aa172b6eeef2ab7fe8686fc90))
* 调整优惠券查询字段 ([b5fad72](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/b5fad72aeb9468463a5bc6af8a33dfed3db15072))
* 更改title ([8f99505](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/8f995058f9a1abec3800a65c3b3b718090b286c6))
* 兼容导购跳转云店样式 ([6542964](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/6542964d28028c6fcba4283a84b361fcf49fb59c))
* 路由调整 ([692cd32](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/692cd3290d60e09c84ed91ae15168569d2eff25f))
* 商户端路由更新 ([22d0eb8](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/22d0eb849d7618552a9f5fd0b5672dd654da23e6))
* 数云合并 ([0b618a5](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/0b618a5a0cd7bcc489f792f5862f3dd735e000e2))
* 添加依赖 ([d45001f](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/d45001fc17f2613be472c1bc721a7b79db904113))
* 修复设置抽奖区域恢复默认设置 ([f5707d1](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/f5707d1a1419880f0ad974674e540ea2b8dfce6c))
* 修复转盘相关bug ([b59c957](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/b59c957ba1ce7f8060052e92f0f1b1bded2fb973))
* 修复bug ([b70b084](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/b70b084c0f7ba96922a0e8ff4da8ef65c43ab8f2))
* 修改抽奖bug ([5b17cb5](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/5b17cb50017a58a427a35f79954151965ea7b985))
* 修改登录退出 ([1b61077](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/1b610778431625d1064caf77c9da34b2241334ba))
* 修改微应用入口 ([e6ac1dc](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/e6ac1dcfd0baa7e20aa09a54b1a2edb835b7e0e3))
* 页面优化 ([36aef91](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/36aef91e5e22c9371352edb6579c72d2decda095))
* 优化 ([96115fb](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/96115fb93bac22812636a665d08b18e64ac8f5df))
* 优化菜单 ([d61ef5a](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/d61ef5ad58669c0246e76c11edbb6ce473621142))
* 优化菜单 ([74f08e2](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/74f08e2f361b6dc1b92af8349fe51900f01214f2))
* 优化菜单路由 ([60aba47](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/60aba47bc5ce9e6b6a1eb3208e2eb1c66456490b))
* 优化路由 ([36be425](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/36be425294e50a0cbb95d27c0bedcf127ca3efe5))
* 优化路由 ([78db90d](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/78db90d12d58ba1bfabcf562779fc4710771d790))
* bbc优化 ([25c6719](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/25c6719b16151f0a61ed34ffd798bdcd3dd50cdc))
* bug ([bbf67d9](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/bbf67d9201252aae72bd8e5f205c0a2d7e6d9e9f))
* bug修复 ([b482660](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/b4826601230e455ca3abae35c6fcaa269b04bcac))
* bug修复 ([5348ab2](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/5348ab20711a56eab0d01d652d6ce1534b9622b6))
* bug修复 ([3b00148](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/3b00148c87ebcc96812c0609021f1f4b91ebe9bf))
* bug修复 ([adc70e4](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/adc70e47324d200dd275784d5cf21ee1987a4c56))
* language ([456648a](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/456648a7a758fcc4fb80ea3dff254a2e507de883))
* merge ([c89d58d](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/c89d58d0ded6a040cb959eda9eed6a2a87093d0f))
* merge ([32906a6](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/32906a62141d42141a8c1c8b458846a4c924a893))
* router update ([c960f28](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/c960f287505f40b53473149385da2a2a1586de84))
* sp-form-plus优化升级 ([f66804f](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/f66804fb353dacc23367872b2ca72fefb93d49e4))
* update finder ([ae86abd](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/ae86abd8af4768793db7b7c5044fbc0389583053))

## [3.21.0](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.20.7...v3.21.0) (2025-05-29)


### Bug Fixes

* 登录优化 ([e2c0802](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/e2c08025db65d65cb367ac8625e18d51d243a4a8))
* 更改title ([5cd66c0](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/5cd66c04461a6ee86e0275fe894333acff44e902))
* 修改打包配置 ([15c1845](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/15c18457ad7f3225acb0345eeab4b2a50e3d511d))
* 修改软文中提交参数 ([01815c4](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/01815c414ddb25ffdb0dfb6cfda14a98924748a2))
* 修改图片组件 ([7a4d084](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/7a4d084e9458ef0a52d8f1c7bcf655945b826848))
* 优化软文列表 ([d737eee](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/d737eee42b5490a610bcb2891e24305a256758b3))
* menu优化 ([0abb357](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/0abb35785392b84a2c69739ed012bf61c8b7dbde))
* menu优化 ([6b122f4](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/6b122f4debfaa3ffad3b5f7f5b838496064e6e8a))

### [3.20.7](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.20.6...v3.20.7) (2025-05-22)


### Bug Fixes

* 优化软文AI ([a586ced](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/a586ced2b62b48b974b3802ed1de91fbf7230225))

### [3.20.6](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.20.5...v3.20.6) (2025-05-21)

### [3.20.5](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.20.4...v3.20.5) (2025-05-21)

### [3.20.4](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.20.3...v3.20.4) (2025-05-21)

### [3.20.3](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.20.2...v3.20.3) (2025-05-16)


### Bug Fixes

* bug修复 ([6933796](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/6933796a83b42bbfa0d21bb56a69bc5b3609891c))

### [3.20.2](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.20.1...v3.20.2) (2025-05-08)


### Bug Fixes

* 【ECX-6638】 添加白名单问题 ([cb2d0b4](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/cb2d0b4fe87d70d1759fd9f69e188acdcbd103bf))

### [3.20.1](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.20.0...v3.20.1) (2025-05-06)

## [3.20.0](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.19.10...v3.20.0) (2025-04-27)

### [3.19.10](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.19.8...v3.19.10) (2025-04-23)

### [3.19.8](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.19.7...v3.19.8) (2025-04-22)


### Bug Fixes

* 导出404 ([b936b6c](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/b936b6c7751fb601333cbcbb1f1538705edff347))
* 修复导出路由 ([c39c1b9](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/c39c1b919ccaee85ed7f10e01a9d9dd7a1cb8033))
* 修改官方商城title ([b5da168](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/b5da168eebe9a1e46672d65d1df00146c1d2ae22))

### [3.19.7](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.19.6...v3.19.7) (2025-04-15)

### [3.19.6](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.19.5...v3.19.6) (2025-04-09)

### [3.19.5](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.19.4...v3.19.5) (2025-04-09)


### Bug Fixes

* ugc 编辑路由404 ([786489f](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/786489fb6553c73ea7f491e73e3aa0e9389b0737))

### [3.19.4](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.19.3...v3.19.4) (2025-04-08)


### Bug Fixes

* 阿里云提示文案错别字 ([9429589](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/9429589720ab670bcb2c702e6f7e335cce35ab40))
* 白名单编辑店铺 ([7f3312a](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/7f3312a8164be76451c56d9c1b0026bde0f49286))
* 店铺白名单开关只有在云店版 平台端有 ([4f844e3](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/4f844e3ed9ea207502fe1429c9e6b4c3c336b21c))
* 店铺端，只展示自己店铺下的白名单 ([ec4c217](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/ec4c2178dc394810e008f444758aa3fd6bfc7981))
* 内购订单url ([022c2f0](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/022c2f0f10be9b5bb00479e2e178efdb81b464c1))
* 内购活动订单404 ([aae25e1](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/aae25e17d5f78687a93a725266fbf921a7af489b))
* ECshopX端入驻商户隐藏进店白名单开关 ([e9bef3b](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/e9bef3bd810f4bd26273fda82b282c4881f56f3f))

### [3.19.3](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.19.2...v3.19.3) (2025-04-01)

### [3.19.2](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.19.1...v3.19.2) (2025-04-01)


### Bug Fixes

* 店铺号不展示 ([953a542](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/953a542e5cfb21e0f38fce2643eb332b8aa6eb5d))
* 翻页后丢失已选店铺 ([d474841](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/d474841c51edfceed6ee7320f6350c2f60735a14))
* 生产环境添加js压缩以及移除console ([6659cab](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/6659cabf197454fa577e2feeb37bd104d346b561))

### [3.19.1](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.19.0...v3.19.1) (2025-03-28)


### Bug Fixes

* 内购路由跳转 ([f1aac53](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/f1aac5388047f8eff81d2836f04a620bc67ee88b))

## [3.19.0](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.18.9...v3.19.0) (2025-03-27)


### Features

* 店铺白名单页 ([41a56ee](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/41a56ee986480d373c715b3ec16d2fc52d9836e2))
* 店铺导入，白名单导入 ([91d7a3c](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/91d7a3cdab7f2b7c01b1c633c0b908afd926551c))


### Bug Fixes

* 白名单页店铺查找字段修正 ([1e8b8cd](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/1e8b8cda0bb1d3ff748132dabe262c2e19989e87))
* 导出问题修复 ([e484294](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/e484294008118da3f3c1cfa00bae486e03f1c6b9))
* 会员详情path调整 ([5fc223b](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/5fc223b07d6b8d6cf8a571d1abe11786a7fbf774))

### [3.18.9](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.18.8...v3.18.9) (2025-03-26)

### [3.18.8](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.18.6...v3.18.8) (2025-03-26)

### [3.18.6](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.18.5...v3.18.6) (2025-03-26)

### [3.18.5](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.18.4...v3.18.5) (2025-03-25)

### [3.18.4](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.18.3...v3.18.4) (2025-03-25)


### Bug Fixes

* 修复菜单 ([48d6dcf](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/48d6dcf2bd2021c15ba3d76fa6eb238ee1dc5b6f))

### [3.18.3](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.18.2...v3.18.3) (2025-03-24)


### Bug Fixes

* iconfont ([fde835d](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/fde835dad8365a918eea9e4dd91e1f6f8876f9b7))

### [3.18.2](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.18.1...v3.18.2) (2025-03-24)

### [3.18.1](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.18.0...v3.18.1) (2025-03-24)


### Features

* 店铺端增加 店铺白名单 路由 ([ea102ac](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/ea102ac6929e0387b2fa53362b3bb66bff8d3ea4))
* 店铺列表修改 ([051ad7c](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/051ad7c09a927945bc043ec149dbed591cf56ff2))
* 店铺选择器，支持多选。增加 店铺号筛选 ([7b9eb74](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/7b9eb74223e20a4fdc1ba94d2294c126e70d3318))

## [3.18.0](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.17.25...v3.18.0) (2025-03-18)

### [3.17.25](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.17.24...v3.17.25) (2025-03-18)

### [3.17.24](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.17.23...v3.17.24) (2025-03-18)

### [3.17.23](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.17.22...v3.17.23) (2025-03-14)

### [3.17.22](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.17.21...v3.17.22) (2025-03-13)


### Bug Fixes

* 积分商城支付方式初始值 ([33f56f3](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/33f56f3c6311629e0edf164dbba78ce50151bfd2))
* 请求参数 ([d1e57df](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/d1e57df9e948d805f6062dc55e89704ec98d4977))
* 请求参数 ([91671bb](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/91671bb6db99c1dee93513d57a4ed577ccc8ab35))
* saas版本 ([1341e2d](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/1341e2d71ec2221f71e18c72c93494e58ba9e44c))

### [3.17.21](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.17.20...v3.17.21) (2025-03-10)

### [3.17.20](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.17.19...v3.17.20) (2025-03-10)

### [3.17.19](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.17.18...v3.17.19) (2025-03-04)

### [3.17.18](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.17.17...v3.17.18) (2025-03-04)

### [3.17.17](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.17.16...v3.17.17) (2025-03-03)

### [3.17.16](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.17.15...v3.17.16) (2025-03-03)


### Bug Fixes

* ECX-5732 ([ffe3835](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/ffe3835bce6546d502abfaa9237e1c85a65cf711))

### [3.17.15](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.17.14...v3.17.15) (2025-02-28)


### Bug Fixes

* ECX-6148 ([4fa08fd](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/4fa08fd7c6434e880c8568954921a86db2d00264))

### [3.17.14](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.17.13...v3.17.14) (2025-02-28)


### Bug Fixes

* ECX-6146 ([f0edf38](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/f0edf38cfae219e5ce6b11bdbdc27fb474ef9854))
* ECX-6146 ([b737cd7](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/b737cd7a9f6108d4f8a283ca068b75e10cb820b3))

### [3.17.13](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.17.12...v3.17.13) (2025-02-28)


### Bug Fixes

* ecx logo 替换 ([f5bec4e](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/f5bec4ed91c9677281676d5290f67e8c199adf4f))

### [3.17.12](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.17.11...v3.17.12) (2025-02-27)


### Bug Fixes

* ECX-6134 ([d7172a7](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/d7172a715fecb861490ce73896170d6cfb52ab8e))

### [3.17.11](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.17.10...v3.17.11) (2025-02-27)


### Bug Fixes

* ECX-6124 ([782a42e](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/782a42ea6d0c4103e2606aeefa2aa7fc5f76e897))
* ECX-6132 ([915e6ec](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/915e6ecb6d4ee72927a14f92e8bdd7a31bd83529))

### [3.17.10](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.17.9...v3.17.10) (2025-02-26)


### Bug Fixes

* 店铺数据 ([5ee5e6b](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/5ee5e6b9a0b7c0dc87484ad7b3343435a52185f2))
* ECX-6128 ([123a35e](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/123a35ead528b4d50d6529ec7c718d3c64f75dcf))

### [3.17.9](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.17.8...v3.17.9) (2025-02-26)


### Bug Fixes

* 操作位置放在左侧 ([0685bbb](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/0685bbbe006d9cdad4bad4e5a8e9890788d3be58))

### [3.17.8](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.17.7...v3.17.8) (2025-02-25)


### Bug Fixes

* 固定列 ([5bbba31](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/5bbba31d3336e198d23a6cb7e4177d6365c38e36))
* 固定列 ([70dc25b](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/70dc25bc48d036ad98c243a004638dad65e953c7))
* ECX-5960 ([f3aa36a](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/f3aa36ae2738855d10a3d9cc125bae4559a76a0e))
* ECX-5960 ([6b756b0](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/6b756b0340b732221a329719f5b60d9b86530044))
* ECX-5960 ([df33c33](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/df33c33b53d467315cab6e5a106956ea5e92379b))
* ECX-5960 ([ae25d6b](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/ae25d6bdb3d1be4c2bb54486598a0400bd0020a2))

### [3.17.7](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.17.6...v3.17.7) (2025-02-25)

### [3.17.6](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.17.5...v3.17.6) (2025-02-25)


### Bug Fixes

* 店铺销售状态" ([5ff9bcc](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/5ff9bccfdbd2205cd91f88a7cd79d89ba0285fbf))
* 店铺销售状态" ([5fabb2f](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/5fabb2f161a0dadfec663fb718abf45305142921))

### [3.17.5](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.17.4...v3.17.5) (2025-02-24)


### Bug Fixes

* 固定侧边 状态显示 ([06dae90](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/06dae90079abbf50a334c02b366f1205d2946fca))

### [3.17.4](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.17.3...v3.17.4) (2025-02-24)


### Bug Fixes

* 移动端模版放开到20个 ([0573965](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/05739654c44df89db9d9371844ad3b6666690239))
* ECX-5805 ([14173be](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/14173becfe7632a243f3f8c0931cc2c83e96de2d))

### [3.17.3](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.17.2...v3.17.3) (2025-02-24)


### Bug Fixes

* 筛选 ([b669005](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/b6690055a2de779b9c3fb3a4cad8ed50ed693d28))

### [3.17.2](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.17.1...v3.17.2) (2025-02-24)


### Bug Fixes

* 编辑/新增商品则不应该出现禁用的模版 ([1d15ab0](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/1d15ab0ce3c42d554f3d67bb56514baadaf54208))

### [3.17.1](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.17.0...v3.17.1) (2025-02-14)

## [3.17.0](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.16.10...v3.17.0) (2025-02-14)

### [3.16.10](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.16.9...v3.16.10) (2025-02-12)

### [3.16.9](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.16.8...v3.16.9) (2025-02-12)

### [3.16.8](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.16.7...v3.16.8) (2025-02-10)

### [3.16.7](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.16.6...v3.16.7) (2025-02-07)

### [3.16.4](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.16.3...v3.16.4) (2025-02-07)

### [3.16.3](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.16.2...v3.16.3) (2025-01-22)


### Features

* 商品统计导出参数order_class区分版本 ([6d99735](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/6d997353cbeb853985faab84a716877586362663))

### [3.16.2](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.16.1...v3.16.2) (2025-01-13)

### [3.16.1](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.16.0...v3.16.1) (2025-01-03)


### Bug Fixes

* 店铺链接区分ecx和云店版本 ([9130a52](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/9130a52aff75ea3f88b98b59817a40ebc33afcc5))
* 图片不显示 ([ecf73e9](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/ecf73e9feca626d24b137b463bed2fc630f8c4e5))

## [3.16.0](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.15.8...v3.16.0) (2024-10-28)

### [3.15.8](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.15.7...v3.15.8) (2024-10-22)


### Bug Fixes

* 开启商家自配送 ([8caf8e2](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/8caf8e2db6e6dc90a981617b4d723291a34b2b8a))

### [3.15.7](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.15.6...v3.15.7) (2024-10-21)


### Bug Fixes

* 图片选择器路径优化 ([52af06c](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/52af06cb928949e1a3700b9f222e499c141fd83b))

### [3.15.6](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.15.5...v3.15.6) (2024-10-17)

### [3.15.5](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.15.4...v3.15.5) (2024-09-29)


### Features

* 配送管理 隐藏 商家自配送 ([a768cc9](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/a768cc9179635515a948b2f26204b5623b67b979))
* 企业二维码下载 ([675dacd](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/675dacd65559320ee7653b505a6fe98e8878962a))
* 搜索分类字段更正 ([5fc9343](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/5fc9343f6b55f0f8bb9afefd7fdf06dae475edf6))
* 添加公安备案 ([b8f9312](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/b8f93125b3469ef9e8c8280de7a9fbea2b09a152))
* 新增内购活动商品导入 ([11709ce](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/11709ce247739583c83ec69217fed6ef012b7538))


### Bug Fixes

* 内购活动商品 翻页无效 ([bd51fcd](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/bd51fcdd524025234f6cf658b7acef4a876a2889))
* 删除商品后页面不刷新 ([7a8c7a1](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/7a8c7a1dfd0368dd802a85073e13ea3c0d2eb0f1))
* 外部小程序跳转 ([0356c07](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/0356c0722552c7fe0488f80cb9dcc7995690235f))
* 销售分类筛选结果错误 ([f0b7586](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/f0b75869b9958a572c011e73a63d86443379b5f5))
* 销售分类跳转查看商品传参 ([e0b146c](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/e0b146cf96bd09af973c2dd8f7b90399febfdf5b))
* 营销活动进入内购订单，没有携带内购活动信息 ([c329da2](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/c329da2b4e34432583caabc667c7f13bd0534967))

### [3.15.4](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.15.3...v3.15.4) (2024-09-03)


### Bug Fixes

* 订单详情配送字段兼容 ([24068cb](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/24068cbc84ad9b7251a1d94a4b8cef79a860efba))

### [3.15.3](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.15.2...v3.15.3) (2024-08-28)


### Bug Fixes

* 更新商品详情，formlist放入computed动态计算导致select错误 ([195140e](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/195140e0c741c82e9d559ed5e79fa17dd016674f))

### [3.15.2](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.15.1...v3.15.2) (2024-08-16)


### Bug Fixes

* 腾讯地图API升级改造 ([2750f03](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/2750f03f74759c565a19b689a041bbaffd57d26a))
* 腾讯地图key ([a09c9fe](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/a09c9fe17120e49fbca6f91ba77f58f7595a8139))

### [3.15.1](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.15.0...v3.15.1) (2024-07-10)

## [3.15.0](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.14.7...v3.15.0) (2024-07-08)


### Bug Fixes

* 处理shopadmin端概况路由 ([c19a06e](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/c19a06e43680bc85f85f7bccfe3c0772030cc412))
* 兼容处理商品列表接口tagList ([b248532](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/b248532afb8dcad106ff45c1b54941bf6a40c2bb))
* shopadmin 概况路由兼容 ([e577241](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/e57724174600641e6e16fc82839f32c4a35ebae4))

### [3.14.7](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.14.6...v3.14.7) (2024-05-14)


### Bug Fixes

* 赠品新增缺少filter_full参数 ([13e0e27](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/13e0e27cf0687091b9c32ceacdd51477ddababc2))

### [3.14.6](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.14.5...v3.14.6) (2024-05-13)


### Bug Fixes

* ECX-5457 ([abff363](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/abff363dcc447167baeaaaf07c639858cffdfbe8))

### [3.14.5](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.14.4...v3.14.5) (2024-05-06)


### Bug Fixes

* 退款金额字符串问题 ([b1940c8](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/b1940c8f78c41d64a1f870ef54ede9f40417d582))
* **bugs:** 修复昵称筛选内容，修复表单重置问题 ([49a111f](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/49a111f62a5f45df30ae41fd0bdc4c3f2e971254))

### [3.14.4](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.14.3...v3.14.4) (2024-04-12)


### Features

* 增加登录页 背景图配置 ([a0e3d77](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/a0e3d771cb431d462c22a952325850ec702385ed))

### [3.14.3](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.14.2...v3.14.3) (2024-04-08)

### [3.14.2](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.14.0...v3.14.2) (2024-04-02)


### Features

* 装修模板商品挂件添加直接加购配置 ([7192b97](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/7192b97897f4c2ee80db2b0a4b188e7313767eb5))
* adapay配置 ([b4b6694](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/b4b669472fa8d7cd288563d23f43d203296cc322))

## [3.14.0](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.13.19...v3.14.0) (2024-03-11)


### Bug Fixes

* 分账详情404 ([186c671](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/186c671c3380fa0c5d5a61c211b0044536a8325a))

### [3.13.19](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.13.18...v3.13.19) (2024-02-20)


### Features

* 装修模板添加储值链接 ([ea3fd7e](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/ea3fd7e16b41856b9aee76e1552b365f75c6a7ec))
* 装修模板添加积分商城配置 ([5f0099a](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/5f0099a650ed1d4d9ae58adaf315d673ecb6ad38))

### [3.13.18](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.13.17...v3.13.18) (2024-01-11)


### Bug Fixes

* 权限审批添加详情 ([52f6dbf](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/52f6dbf8f0006439fe39ae6d77f7587dc60fd200))

### [3.13.17](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.13.16...v3.13.17) (2024-01-10)


### Bug Fixes

* 优化会员详情、添加储值配置 ([db90a68](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/db90a68c2aee219c881fc18461695c246cd6ff4c))

### [3.13.16](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.13.14...v3.13.16) (2024-01-08)


### Bug Fixes

* 账号退出 ([b1ee086](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/b1ee086072aca8e987c6113092c172efba5a41ff))

### [3.13.14](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.13.13...v3.13.14) (2023-12-19)


### Bug Fixes

* 积分商城 ([517fa79](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/517fa79e91b0d123e09c973ed86c5e2227600882))
* 腾讯mapkey移入.env变量 ([2dc461b](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/2dc461bef800e3f1d4374fe29c0ebfdc71f992d5))
* 添加RSA秘钥生成 ([fea57f2](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/fea57f2af21b125b9548060ed14aa023f9c83dc3))

### [3.13.13](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.13.12...v3.13.13) (2023-12-11)


### Bug Fixes

* 退出登录 ([74e4142](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/74e41427cbfece650f7ba88c7941764ab2ebea89))
* exit ([d3f5349](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/d3f534950fc7baf38ab1a35c3fd11f341383645b))

### [3.13.12](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.13.11...v3.13.12) (2023-11-28)


### Bug Fixes

* 删除package引入 ([3d37357](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/3d37357e4469649ccdc19cc34f2e961191c63815))

### [3.13.11](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.13.10...v3.13.11) (2023-11-24)


### Features

* 添加token失效 ([46b1818](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/46b1818d5d4e6ad88bc3e4fd3dce7da9bb52bff1))


### Bug Fixes

* 修改视频挂件视频比例 ([586f9fd](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/586f9fdacab0a0011732c862d80e57bebc6dc731))
* 修改视频挂件视频比例 ([59ee314](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/59ee314476d694e8cf11e7b42216385571f96187))

### [3.13.10](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.13.9...v3.13.10) (2023-10-30)


### Bug Fixes

* 积分商城商品分类展示bug ([d8740dc](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/d8740dcffc51b64b0b554a114117b85f4d4e8b8e))
* ECX-5037 ([a913c34](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/a913c347fda220a47f01d608750a82481798d9c9))

### [3.13.9](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.13.8...v3.13.9) (2023-10-26)

### [3.13.8](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.13.7...v3.13.8) (2023-10-10)


### Bug Fixes

* 移动图片支持多选 ([d74d8a8](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/d74d8a8fbae4a74eb4a61e188bc3ad71218251d4))
* ECX-5188，ECX-5102 ([192e46a](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/192e46a5b815ee07df45e9f1d71eab35286fb834))

### [3.13.7](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.13.6...v3.13.7) (2023-09-18)

### [3.13.6](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.13.5...v3.13.6) (2023-09-11)


### Features

* 合并 ([933023e](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/933023e9ac3a52fbb22a291c807d361d9629df44))


### Bug Fixes

* 绑定第三方开发平台添加隐私协议 ([01bf272](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/01bf272fd90b173802503da509aad76bd9ffc564))
* 上传url ([fd03992](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/fd03992acb996c841a64bc9a93cde9a74e6d680e))

### [3.13.5](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.13.4...v3.13.5) (2023-09-04)


### Features

* 腾讯云上传 ([44f127c](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/44f127c3cbee3946a8613ee127f5d94d7ff84645))


### Bug Fixes

* 素材中心支持多图上传 ([e529e3a](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/e529e3af67e12ad3d40d695453699ae465d23b63))
* 修复商户端导出 ([527d285](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/527d285c64d95e6896448d3656e820e5184e3e09))

### [3.13.4](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.13.3...v3.13.4) (2023-08-23)


### Bug Fixes

* 修复商品详情自定规格名称 ([d5b742b](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/d5b742bd497836894b13d83435418efaedf76bbe))
* ecx管理分类添加跳转店铺商品 ([e054d91](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/e054d9177b79d2f1f87f576716a72307936d7d1e))

### [3.13.3](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.13.2...v3.13.3) (2023-07-18)


### Features

*  删除团购详情页查看平台全部商品的入口按钮 ([2c25216](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/2c2521630bf654a90169ac4aaa3270a80cbf1218))
* 团长设置 ([e7f72b2](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/e7f72b248e3c87bece40e358b030d4244cc47db6))


### Bug Fixes

* 总部店铺编辑添加楼号、街道开关 ([73fcc79](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/73fcc79551ec42b0416d813fc90ec915074709d5))

### [3.13.2](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.13.1...v3.13.2) (2023-06-16)


### Features

* 操作浮动 ([167272d](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/167272d02bfcbf15ff7c85565ffb53eedc7419f8))
* 团长 ([59d40fd](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/59d40fd8083f426e1dfbee960a0e3aa91a064587))
* 显示 ([96dd3b0](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/96dd3b0b16d20e62ac766aca6d843ab6f1a885f2))
* 只能关联一个图片类型规格，不允许多个 ([a149afa](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/a149afadfb83da43f07e50f7bab61afa1924c8da))

### [3.13.1](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.13.0...v3.13.1) (2023-06-01)


### Bug Fixes

* 云店装修路径选择器取消关联店铺 ([e9b1a43](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/e9b1a431e084f9c163eb47eb11e346c718e67bef))

## [3.13.0](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.12.1...v3.13.0) (2023-06-01)


### Features

* 不要全部取消disable ([e09f216](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/e09f216f4bb31f63de5f0893ab20bbee5842cd53))
* 单价取错 ([7683717](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/76837174c75d70a695e9632980fb955bb9f55636))
* 批量更改销售分类分类展示为数字bug修复 ([d3adab4](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/d3adab44a05efbeea32605ad9f43eb6006b4a906))
* 全部订单样式修改 ([a9247c7](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/a9247c7bac53b5c3237894612677905bf9c39fdd))
* 全部订单样式修改 ([08a94ef](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/08a94ef20fafe6645c20730c7c1b7794b9b8b074))

### [3.12.1](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.12.0...v3.12.1) (2023-05-25)


### Features

* 从feature/ECX-4011分支 迁移素材管理代码 ([c8b837f](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/c8b837ff603284616cfb0ed95c2f1287f1e0f3e0))
* 修复点击全部活动列表里的预览按钮，弹出页面显示空白 ([a4a6e44](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/a4a6e447dd7e4f469dfcaa3c4b2f3f3e382e5dfc))
* 需要可以修改商家的结算账户信息 ([c9e65cc](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/c9e65cc8fe0ee0ef7b18588c06e09af43ccc72d7))


### Bug Fixes

* update newpc_bbc ([2e0a8f5](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/2e0a8f52429d575dc741509f55fc49ac14e42368))

## [3.12.0](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.11.4...v3.12.0) (2023-05-18)

### [3.11.4](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.11.3...v3.11.4) (2023-05-15)


### Features

* 表单勾选 ([56e3510](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/56e35105a20a2bbbac14172efb49b02159f52131))


### Bug Fixes

* 商品参数选择器多页选中 ([efc4faa](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/efc4faa649d3a1a1fb5ac2da3523848514d4e23e))

### [3.11.3](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.11.2...v3.11.3) (2023-05-04)

### [3.11.2](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.11.1...v3.11.2) (2023-04-28)

### [3.11.1](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.11.0...v3.11.1) (2023-04-25)

## [3.11.0](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.10.4...v3.11.0) (2023-04-24)


### Bug Fixes

* 商品列表产地搜索 ([c63081b](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/c63081befc8d5e9c4c2a682c4c3b72bf3a237b73))
* 商品详情组件不显示 ([e4aae75](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/e4aae7558a37da812a3b5f281b5f8282f1da8ef9))
* ECX-4799 ([3741c7f](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/3741c7f553b81f76048dc7c243a12239b4dd38f1))

### [3.10.4](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.10.2...v3.10.4) (2023-04-17)


### Bug Fixes

* 分类异步删除 ([7a14459](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/7a14459383ba2421556f2342eb6b882076899181))
* 商品编辑品牌可搜索、图片选择器可拖动排序 ([0757096](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/0757096d2f76319886c28d7bb83f8e2a7d72dfb8))
* 商品添加获取积分 ([dbc4158](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/dbc41587141bae65ea0758d40f29d89530e359c1))
* 添加自定义页面可视化编辑 ([fd30555](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/fd30555941f4940e1e02ac0bbfa2ab6f18c1f8df))
* 销售分类、管理分类优化 ([7634f0b](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/7634f0b4d592255ef9bf8ff385a6a4c63e086877))
* 修复分类子节点删除问题 ([95c834a](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/95c834a1ac73202aa079f6ecf5247abb4c0fea8e))
* 优化商品编辑装修 ([bf7233d](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/bf7233db84e7dbc8fa74daf094fc92523c4eb485))
* 装修修改 ([6ed3d1f](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/6ed3d1fe00a3d5b834a49538eca77ca63e022cfe))
* bug修复 ([e52d383](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/e52d3831e6040bdb9965297ba0d8ad917c180f44))
* ECX-4668 ([714be53](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/714be53d861c184438e8dafd296dc7375d0f8c43))
* ECX-4690 ([5f41755](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/5f4175597b4211038b644518894e66746fd51162))

### [3.10.2](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.10.1...v3.10.2) (2023-03-09)


### Bug Fixes

* 修改ECX店铺订单发货取消OMS绑定限制 ([da617bd](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/da617bd9f422029981441a5e1ab8466b20ee2cfb))
* 优化 ([5d8a45d](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/5d8a45dea3c6380482cdf555e1d2d2f9093269b8))
* 优惠券 ([7e084ea](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/7e084eaba7ee86d1bedb9cf58fd8cce299c66718))

### [3.10.1](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.10.0...v3.10.1) (2023-03-03)


### Features

* 更改图片名称 ([6af8ce3](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/6af8ce3ec121e867f6871052993a71f55810fbff))
* 商品栅格 ([f6cf5d8](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/f6cf5d8cb7c70f61edde6750e9f11b3abb79ebae))
* 商品栅格/选择商品、查看更多代码添加 ([cf922ca](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/cf922ca8711fe981588853821c5554d5f149e59d))
* 商品栅格开发完毕 ([1dc0107](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/1dc0107689d7a7f06e58e0ddb70537f39c2325c8))
* 商品tab ([b258cf4](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/b258cf4c220c179e62ed10964256fa5f44ab7ffe))
* 商品tab ([c37b9a2](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/c37b9a2b60793b59800252db99450c84318d374c))
* 商品tab ([d75e07c](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/d75e07c7905c9e2808214948d5d65114a237b764))
* 添加 文字轮博 ([b54293b](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/b54293b9ab4a27e6645aa10cd741ccf74d337603))
* 添加编辑 ([e11a7dd](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/e11a7dd7a9ff5f1c1ae9cfc003275701c258ba47))
* 添加搜索 ([cf26efc](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/cf26efc64c39488b41484f276bc5fca7d3a6130b))
* 同步 ([7d5412f](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/7d5412fa77dd65c8c83d19eaf585c3a0cc5c52d1))
* 修改 ([7433952](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/7433952aff2a05b24c2cde58777d69512069f644))
* **imgnav:** 图片导航内容 ([5913fed](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/5913fed0c70897a9512f98b381fedaa34df38290))


### Bug Fixes

* 店铺编辑优化 ([0d7428c](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/0d7428c3f105c3002c369eeb6461e23cd0464773))
* 内购优化 ([6623581](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/66235816bbdba884a6cd1f86be00c36d17657224))
* 内购bug修复 ([d1c3f3f](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/d1c3f3fb2742a5076e805b1b550d6353a20c908e))
* 商品tabs 图片展位 ([8454481](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/8454481712b3903426143e13e14623927ef19430))
* 商品tabs 显示修改 ([e53e990](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/e53e9902305f3bb95c9180ec80c717b19539bd1e))
* 统计优化 ([d5815e5](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/d5815e5fe5c68ac636f8d5c6b67031d997487886))
* merge ([190506b](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/190506bf48a193d0c300a482c2d4ca2b4a252dc5))

## [3.10.0](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.9.0...v3.10.0) (2023-02-09)


### Features

* 多选、单选添加 ([ef7bea5](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/ef7bea5894e78d0a827a70197c76f486d94b1c65))


### Bug Fixes

* 店铺端添加自提 ([5dc8b90](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/5dc8b905748d6d3f65ce3a0c0a0d2e1a89e42ddf))
* 订单数显示错误 ([56b7575](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/56b7575ab8ea0f911f5dfebb826e78b3654fb3fb))
* 多选数据传递 ([eac54c2](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/eac54c281fa4a9ce7e9095b9c7944fb02dab6df0))
* 改错参数 ([42b43d9](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/42b43d9812cca76b0bcbf533a614ac8cbd59bd17))
* 交易单分页bug ([5307884](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/53078847bb2d6be83cad8465ed5bc6f4c9701a81))
* 模板设计器优化 ([fef34da](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/fef34da0fc4b93c205a1d092f5841b4f31c5a65e))
* 模板设置 ([81b7dca](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/81b7dcab4202b93adce50c3e090522dd2449b60d))
* 内购订单 ([2cc3124](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/2cc3124c0a7fd1966cb66d750dac6dc7b8b90d8f))
* 热区组件 ([2c1a51b](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/2c1a51b3549769610c76063b84a49ea4e9d720ba))
* 商品编辑优化 ([6f7f1f3](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/6f7f1f3b1a2b7efdf64a98bec0da341bfe6ae739))
* 商品管理改造 ([47c0e14](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/47c0e14fe262ab6b7fe1060ac62faa22e0a70d08))
* 商品管理图片问题 ([81e53a6](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/81e53a64e7764a0cba80d2dbc74d51c534e6cd08))
* 商品管理优化 ([cfc324a](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/cfc324a26f81c67aa4d028a76c4e190705c54164))
* 商品管理bug ([725e23b](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/725e23b248e6e88b42d5c6abc6c1bef0326158ee))
* 添加图片分组 ([096f474](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/096f474349d19a0caa82aa88dc3d7e1eb23b9382))
* 选择器优化 ([7b1f42a](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/7b1f42a5da3139cf38be35c15ce6fdd24918673a))
* 优化 ([0b3e7ee](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/0b3e7ee618e60c34f38231d73ef8f5310e5d2f76))
* 优化path picker ([daf22d2](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/daf22d2c786b518a9fbcd8f6ffb3b13bbacae9cc))

## [3.9.0](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.8.1...v3.9.0) (2023-01-06)


### Bug Fixes

* 店铺保存 ([0587521](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/0587521a249de427e2fb0eb3d88e0e2ae77477eb))
* 短信模板优化 ([bc7ee16](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/bc7ee161dc73095ea0269db15fa3546c67c4d20a))
* 内购 ([5c76491](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/5c76491b38931521bbe8c8086a9e3f53b16cf718))
* 内购 ([254182f](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/254182fa822c7d8da7ce8f7c2c7f1411525b7ff8))
* 内购活动button ([047e19f](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/047e19feea0e1c92eeeba1e0451b7a6103a67162))
* 素材可复制 ([a61547e](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/a61547e4cbccef49e980d4b675c18f258f3f4684))
* bug ([1f830b5](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/1f830b53e14de616071ebf7935f74e04faff4286))

### [3.8.1](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.8.0...v3.8.1) (2022-12-27)

## [3.8.0](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.7.1...v3.8.0) (2022-12-16)


### Bug Fixes

* 绑定OMS，订单不能发货 ([e88d680](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/e88d680f0072ff008c7c0d4f1ad765fec638e1d5))
* 绑定OMS，订单发货提醒 ([8ab76a2](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/8ab76a2935c92cb27760b56cd4eefc855d821807))
* 单选规格，提交报错 ([48da5b4](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/48da5b48f954f11a5486e840f7113d355d808c90))
* 店铺端取消同城配入口 ([9cdd5d7](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/9cdd5d77f5828d16def26837b024c30e338a8cdf))
* 短信模板搜索清除 ([920a8c4](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/920a8c4e567895f79a9783cf18a1fa67ab427163))
* 积分商品接口替换 ([f44aa98](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/f44aa98e90cb4adf822fcf4467dce936e6e0808c))
* 积分商品售后退款金额 ([fa05e29](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/fa05e29af31dce28aa411fb1d356d53839077b05))
* 经销商端详情报错 ([1fdefcd](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/1fdefcdab676784f6200151020ef2949cc944d4e))
* 库存价格修改 ([9289b1e](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/9289b1e1af7fd2a57cdf4ea590be3642f4e01f21))
* 美洽配置支付宝提示 ([2ec3a0d](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/2ec3a0d04e0c72adbfbcc1fdcbb2f7aa411d3a72))
* 目录优化 ([8392eb0](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/8392eb02489532751fbb6ae6256421337082c655))
* 内购 ([7e30a03](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/7e30a03fd22ea93f65cbfea9e81e645b69ee8a4d))
* 内购营销 ([defc3fb](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/defc3fb59e9d6eb31262637cecb163aac5c1d01a))
* 售后平台审核 ([f6344be](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/f6344be6ed9df1a0187b462b048e13fb5b2c6e59))
* 售后确认 ([b1422c7](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/b1422c7934f3a989daa233a481dbe583caf62fff))
* 售后优化 ([55d4884](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/55d48847b7ae8ecce6eb07f0c71b0c3eb76fff49))
* 退款金额 ([5427e20](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/5427e202e471f50628c0a29bc29fb03a48732980))
* 修复支付宝上传头像后，后台不显示问题 ([c315290](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/c31529022bf5664338b8138856ba0b6b0eedd942))
* 应用中心 ([f215c35](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/f215c3548e757580d1998d5aa507e9784779cd84))
* 应用中心图片更改 ([b8855e9](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/b8855e9593cd828e0f09808ef02035ebf312a119))
* 应用中心优化 ([f3e7bb6](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/f3e7bb63cd52f1e43abcf77280c870c815477f8c))
* 自提点绑定店铺 ([eb25528](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/eb255282564f2e1a4195b06a280f19e7aec275bb))
* fixed ([d4aee3c](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/d4aee3c05e683a1b89d6553567ede353caabbdd9))
* oms发货 ([84abe3d](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/84abe3d57a5ca6caaf5a3fe1e267531c58c9783c))
* PC管理后台功能支持的购买端提示 ([bb68228](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/bb682280f5df9d1f25aca47a2d92dcdebcd74ba1))
* progress_msg ([68c2a0e](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/68c2a0ea75d7d82679319f0fc492e929362a6ac7))

### [3.7.1](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.7.0...v3.7.1) (2022-11-28)

## [3.7.0](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.6.1...v3.7.0) (2022-11-25)


### Bug Fixes

* 地址显示修改 ([f4f2dd8](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/f4f2dd82d32cff3866481b41b34d07f1f000ff46))
* 售后优化 ([7de5fcd](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/7de5fcdc5e6a03f47ea67256cb1647852dbb62fd))
* 文案修改 ([d8206af](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/d8206afdaa237068349e2f7a9ecf5542d78abf5a))
* bug ([406056a](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/406056a5294a37324a3536c659f56f8df6ed769f))
* bug ([6ae16fb](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/6ae16fb2f6fbc8c65284b70b6e17a19f6746aa8f))
* bug ([2959180](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/2959180504d3b8aef4d14d2237e07548617bd73a))
* bug修复 ([109a160](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/109a160c7d307e03bb80838196f0e109057db8a6))
* max length ([3f387ca](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/3f387ca2ce68c36a54fece2dc67bd3ec311fab42))
* mieqia ([0d0b587](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/0d0b5879820b043c293bc5ca0f05d60828486215))

### [3.6.1](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.6.0...v3.6.1) (2022-11-17)


### Bug Fixes

* 店铺 ([af2f95a](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/af2f95a8190ea8eaf4ada78a649b0f4a0f6bc27e))
* 美洽客服 ([b21c3eb](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/b21c3eb488e4a2e42c26a0ffdc169c1dce76b028))
* 市场价显示金额不对 ([eb9f9f6](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/eb9f9f65c53290553799de587a12c21295275057))
* 同城配开关 ([ce219c1](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/ce219c1c39ce9ae130867296af168b13683cde2e))
* 修复添加店铺 ([e2553e5](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/e2553e59d0daad54e6ef7d64869d936a1220a0bf))
* 修改上传图片大小限制5M ([a000bf3](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/a000bf36e957b31b23d75afbdd81cf10f2b2032b))
* 页面装修中滚动组件无法设置链接 ([4c5ba96](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/4c5ba96710257f6c138b923641bd06b02433a2c0))
* update ([837e35a](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/837e35a106787d36bc890d34a384c2a57ea8d9fa))

## [3.6.0](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.5.0...v3.6.0) (2022-10-31)


### Bug Fixes

* 店铺编辑保存 ([5fa8efa](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/5fa8efac47fabcc4f1c9bd11e940e2d5aef42aaa))
* 订单状态 ([d94facd](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/d94facdde93b077b7f59cd0e4c85491eb71de3fd))
* 恢复店铺端商品编辑保存button ([85b4f52](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/85b4f52af926e89a56f329957f08803f56d5958f))
* 回退ECX-3493 ([e5a121b](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/e5a121b60779dfc8534653cd52c1075b72bbdb45))
* 会员价 ([578c9d8](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/578c9d8b82447622124201759c83f1b116523fba))
* 客服配置 ([d8137f1](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/d8137f14cb194f3cb5e305f4c54f42fc3797f1fa))
* 门店订单 ([58d2d2c](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/58d2d2c73b60d35823e0c0099d228aa3310ed1cb))
* 模板装修标题颜色重置 ([dcae7d5](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/dcae7d5047135aa21143e21a4a672a3b34ce6db2))
* 售后 ([375bbf1](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/375bbf17fdb64fe63a8be9a468ad4e0e78e83e3f))
* 售后回寄地址显示 ([777708e](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/777708ed931ff82788c6236c56083b7e8ed1f276))
* 售后process ([6dc5996](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/6dc5996e53c25a10a48e6609321eece8049ec558))
* 退款 ([6cc048e](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/6cc048eb51f592df06c0520bc6f1628736ca7b76))
* 云店店铺端不能编辑商品 ([012daf6](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/012daf648503be1415d2349651b1d92be32d8cd2))
* 自提点关联店铺 ([b8d32b1](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/b8d32b1dd34e1488a72f178417fd444bab817df8))
* bug ([9bb9d90](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/9bb9d907ae93bf5c5999a396c353c609c559d033))
* dialog 对齐 ([5036071](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/5036071045277dd23cbedbd870b775daf28d1f25))
* ECX-3493【ecx后台】编辑店铺范围配置，接口报错提示"店铺ID必填" ([fb9da2e](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/fb9da2e18bad062ad8799e79e1fc77c0c13c2f93))

## [3.5.0](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.4.0...v3.5.0) (2022-10-19)


### Features

* 模板装修添加页面配置 ([737bb40](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/737bb40366dadfce54b3d103090941fe6a719e07))
* 平台版放开兑换券 ([749991d](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/749991da6acf86e7bf2e90ddaf009d0e7bb83772))
* 自提地址 ([23208c4](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/23208c4b8647029b2e9f5f4233b411fb1520ff56))


### Bug Fixes

* 店铺商品设置sku ([405cdb2](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/405cdb2dd6131e86eb6cba16b301d66ad2005880))
* 店铺商品详情 ([905338f](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/905338f2c6dcb0ec5317c416d4e17f0c94a31bed))
* 店铺商品移除 ([ee9d4d9](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/ee9d4d9fcbc243906430fe93d9cf26db403ee568))
* 店铺商品支持改库存 ([6cce2f7](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/6cce2f73596f11ab5ff30d599e47a330c4e3b961))
* 更改店铺商品接口 ([1e812f7](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/1e812f7a4442f2987e2edc9ef6e69a1c8d29aeb6))
* 可售状态 ([ed924d5](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/ed924d5c1b84ca5b590ba451d06e90394f9eeca4))
* 库存 ([44877c3](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/44877c38d930a378518b964483e2b832621cc3f7))
* 模板装修 ([0ed89c9](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/0ed89c9e10cc557790b5df7f93e545bdbc3afffb))
* 切换淘宝镜像 ([6decfb2](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/6decfb2faa61c824e4fb93ba6849b6cb492cacf5))
* 商家商品详情 ([0ac497f](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/0ac497fdb8a73c8a6f59cc1b65ee3d4a3cadbdcc))
* 商品详情 ([12204c1](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/12204c1ce64358f7c4cdec064cf3a613ad16a3dd))
* 商品状态 ([b7c07a8](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/b7c07a8315f57790edfeda56a28e27696f99b51d))
* 上下架 ([27bf5d0](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/27bf5d054a53598f93e3d1f2721c07e79dff41fd))
* 设置库存后自动刷新 ([80180a5](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/80180a572926d39176b0eccfb156f8ea0a7d9708))
* 审核 ([4233257](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/4233257a6d14d86881df5891b8965bd2873d7652))
* 修复商家商品 ([32126cb](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/32126cbcd443f810fd24c44de71f29396a3371be))
* 云店店铺商品 ([a0cecf6](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/a0cecf68964496b30622d8634580a74736fa0f93))
* 自提时间段修改 ([760caa8](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/760caa820f136e01c5a07592a4cd88a4de55abbd))
* bug ([09f2000](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/09f2000562851468b9365e3278820391aff72c5d))
* finder ([f1423ca](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/f1423cabbb15c4b5563cf63feee52416b4d53364))
* goods_id ([57ca959](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/57ca959943d6e0cb6ed2b48ceaf5675fad612b52))
* router ([5c515b3](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/5c515b31e0da34a83d1d1d2a4a5450ae2b5c3152))

## [3.4.0](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.3.0...v3.4.0) (2022-09-16)


### Bug Fixes

* 订单改价 ([14ab3ab](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/14ab3ab194aa9a0d689fd730400834d0ae79da07))
* 订单改价 ([b0c6216](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/b0c6216b38709c95b3b539caa5638f9a4802ddb0))
* 改价 ([5d355c0](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/5d355c033a0c48782ab5b0d30fb17f6f4172954d))
* 改价bug ([2a7d7ce](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/2a7d7ce2e2bbe5fa743fa266d018039f9554bd08))
* 取消平台端对店铺端订单改价功能 ([1bf88f0](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/1bf88f040cfefa9d5809578f4f241c68c3fe9df2))
* bug ([04f78ca](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/04f78ca64dcfeb8784428f3dad435b7935e5f504))
* ECX-3221 ([25b3235](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/25b32353a28b9d3612bd119ce0940e20ef3ea208))
* process ([91b6251](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/91b6251e70c228c289b67603896189a5de22c76a))

## [3.3.0](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.2.1...v3.3.0) (2022-09-01)

### [3.2.1](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.2.0...v3.2.1) (2022-08-25)


### Bug Fixes

* 店铺路由404 ([6010319](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/6010319ef54a0c120cfc3a3b373806420b45042e))
* router ([306aa44](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/306aa4400f005c637a6fd33f282cbbf092218519))

## [3.2.0](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.1.0...v3.2.0) (2022-08-04)


### Bug Fixes

* 优化 ([5ce433c](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/5ce433c360bc17108e61453be796864816024196))
* ECX-2785 ([0605559](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/06055596d5f7120f0b2bb3ca830c92df62c32a75))

## [3.1.0](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.0.0...v3.1.0) (2022-08-02)


### Features

* 3.1.0 ([9debf7b](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/9debf7bd546f755343551f89ff9c67de2e50fa03))


### Bug Fixes

* 店铺审核售后订单 ([1f8b601](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/1f8b6012036783651e2b5a4ae995047e0a5bfe61))
* 兑换券 ([db070f6](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/db070f65a31c98ab5934bf46744f3e2e0210fb5e))
* 会员查询 ([2416efe](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/2416efed81ddd9b24ed78d9589e6b7ad28696de7))
* 会员列表查询 ([1ae0c68](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/1ae0c68dff03d46156a4b332803976c8e3596d9f))
* 积分 ([166aa69](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/166aa69b2909b41ef9e1f36dabbb4c14478267fd))
* 积分路由 ([ce2157d](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/ce2157d6395659d2b0e19205f460c858d748075f))
* 积分升值UI ([562adb4](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/562adb4f88cc7fcbf90a8160464f0795b0910b67))
* 激活 ([1d23ee5](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/1d23ee55e7ef89bf99981a1c4d5e25babb93e0a3))
* 开启自提订单 ([10ea981](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/10ea981efe45ace77df4081d44354b882302426e))
* 路由更改 ([17a2a86](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/17a2a86369c8732c9bf5536846fbf9b4a074f55e))
* 内购开启店务 ([6eb5cf3](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/6eb5cf397a42ab65ec3b96f46c621631089cd878))
* 券包 ([e5b8d9d](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/e5b8d9d4254a390b0af7a63ab72540e65df77dca))
* 图片上传 ([4b96f89](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/4b96f8905e2f026a67f9d0add667d224fa2a73fd))
* 优化设计器 ([94f0e22](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/94f0e22b9a0a83d9442b01604d6fdc0f1374f7c3))
* bug ([846c358](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/846c3583b5161311799cb888aa3ed133508d0709))
* bug修复 ([64faa9c](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/64faa9cd345f6fbff318ec869982c9feb94b75ab))
* bug修复 ([a356ec3](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/a356ec3222e8ed5c0c5160bf172007da78774117))
* ECX-2718 ([5881d21](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/5881d214a3f2b5e45c3a11087af541929ec8592a))
* ECX-2733 ([cabd216](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/cabd216513d7b42b9de94613f545ca01b6b12b79))
* merchant端添加微信配置 ([e1c639b](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/e1c639bfad6e25dfe41ff5bd0124c099e85ae1da))

## [3.0.0](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v2.10.0...v3.0.0) (2022-07-07)


### Bug Fixes

* 菜单 ([fdf84a4](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/fdf84a4e206770e9a203adecd3bf1cf2e80b2b68))
* 内购订单限额 ([d504d70](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/d504d709b30af45cd7496ded483c998245f1680f))
* 优惠券修改库存 ([fb87c8d](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/fb87c8d1ef6a86db088da7a959fd11ce621299c8))
* bug ([a6cbe40](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/a6cbe40369639b5d377deca13ed06ecbfe9b0ff3))
* bug修复 ([4e2994d](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/4e2994d0e49d07aaa55a12e7e1aae3ef044b4cb3))
* bug修复 ([c534700](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/c53470016897509e420ee45c97c6db85e07584ee))
* ECX-2366 ([27fee1e](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/27fee1ed7002ef18cb1327213679f67856963cda))
* ECX-2453 ([0b26ee6](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/0b26ee690440505a95bce4f20c1b61816e7158ae))

## [2.10.0](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v2.9.0...v2.10.0) (2022-06-23)


### Features

* 2.10.0 ([e2eff32](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/e2eff3298f695f67890f91c0a673c8e324fc8f83))


### Bug Fixes

* 撤销店铺会员 ([152ed05](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/152ed052a57cf1d9b6518776c09c1e1ffa31a858))
* 店铺营销活动 ([bae6f13](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/bae6f138eafaf12e5265e11fa4b50595d0819e1d))
* 结算 ([af9a7dd](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/af9a7ddd022289319c4a50a8af4f9ec06513a922))
* 明细导出 ([fb3f829](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/fb3f829fbd415c893479836c27450e400b2c25fc))
* 明细导出 ([975a1ef](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/975a1ef34d2641f09f68eae60975a31aa3660588))
* 设计器优化 ([2e6dd2a](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/2e6dd2a54db78355fe369118ec2669e47f36efd5))
* 时间格式化 ([4db5b60](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/4db5b609918ece7fdeb50550f62f28dda9d73d7d))
* 添加导出 ([44e1c46](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/44e1c465d194c66ef583cb38e8fd51b5c5d1c5bc))
* 优化 ([0b50be1](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/0b50be154a1947999ecbd5ce18a39b477bd3110a))
* 字段顺序 ([1fcb062](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/1fcb062f331e5b96e3c916560595ce4ddd55f629))
* bug ([3062055](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/30620553412057a67585f521ebeaf5e9213a99fb))
* bug修复 ([8cb138c](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/8cb138c56bacb40910abdd99d357c3e4d347227d))
* bug修复 ([7506852](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/75068529a5f99d8bea04f56c3d0db50dd4116f2d))
* bug修复 ([12d90e9](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/12d90e95fed734232bd228b6ad63097857aba3ea))
* bug修复 ([31c874c](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/31c874c0665b8ea668e4bb3cfbee83de442c1061))
* ECX-2119 ECX-1934 ECX-2243 ([190cd3d](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/190cd3dacd9c56c70cbfebd3f3bb064e0e3ca878))
* ECX-2243 ([febf460](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/febf46021f3e3b5e42cd49d68ac6fd68419b5de5))
* ECX-2302 ([e03e78a](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/e03e78ab5c720da1d6b8984515ff35e8bcd16187))
* ECX-2325、ECX-2326 ([97eadde](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/97eadde318b43a95bc83f9f8975d2954e686c2a1))
* ECX-2429 ([614464a](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/614464adfbe49d144d3f8c13b39289c834643ccd))

## [2.9.0](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v2.8.0...v2.9.0) (2022-06-10)


### Features

* 2.9.0 ([2933bbc](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/2933bbc5b232260a8bdf5754131fcfeebab2fe0b))


### Bug Fixes

* 店铺端添加路由 ([43a8f4b](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/43a8f4bf70b519688f4978197fd511d505d9c4e0))
* 分销比列 ([459f093](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/459f0933db4be4a4a5997de72ec4aae548928534))
* 会员等级添加等级说明 ([761c28b](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/761c28b2e559fe17bdd63b9876dac8ed51e690cb))
* 配置 ([0a63eaa](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/0a63eaa67fd1ebada07858ace173f638caf42677))
* 修改佣金提现状态 ([3a16f7c](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/3a16f7cbf78eafb8a0337f4018f9abb044d2e98f))
* 佣金 ([13b1a4d](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/13b1a4d8c02566d5e0decb75a8937d1a2d3d1269))
* 佣金提现 ([9942564](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/994256462ef5249645ecbdee78bab7924b9f85f9))
* 优化设计器 ([93d4661](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/93d4661c4327993aca05b9e57ca7a75a0156539b))

## [2.8.0](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v2.7.0...v2.8.0) (2022-05-26)


### Features

* 2.7.1 ([a87c860](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/a87c860e8711a850e05d2150c4f295d794907bac))


### Bug Fixes

* 地址详情 ([37d4a13](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/37d4a1354f974d990653d9f32ca098dd367a45f1))
* 订单详情价格 ([47de6cc](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/47de6ccecde1cde7363903d9f31d4701c486721a))
* 积分添加富文本 ([c9e0bbd](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/c9e0bbdc502604e4f55513538e3485830a2104b4))
* 价格设置优化 ([40ebcff](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/40ebcff8ad80fdaf9cf647ee7d43bc3a81946737))
* 社区团团长注册 ([ccacd25](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/ccacd25ef4cf3a0ed5656f455c1c92d8aded22e9))
* 社区团优化 ([a3768e5](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/a3768e5d2c56833038508f565d8c0d07586096a0))
* 添加社区活动配置 ([ad31a82](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/ad31a824aa6849bc36e9c61a68ca5e09170d9417))
* 通用设置 ([b9cd6e3](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/b9cd6e3f1b702194cd4f03956d70569a853b2bf2))
* 团长申请注册 ([4dd356d](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/4dd356d6e567fd7d021da7356ef6fb54c21d03b3))
* 优化 ([ce0d23a](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/ce0d23a4fe3fe61465b9b658b59760c224b9e009))

## [2.7.0](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v2.6.3...v2.7.0) (2022-05-16)


### Features

* 2.7。0 ([aa1f491](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/aa1f4911147419cb2d4aa7cd5cadbf4ba892c581))


### Bug Fixes

* 团长导入 ([42fc806](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/42fc806542ec758dcaef9f6e3f059f5e9dcf6741))
* 团长disabled ([e63e4b6](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/e63e4b602c2f71e5fc4641d389f4e3d989ad0032))
* 修复选择路径自定义页面 ([fc050d6](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/fc050d6f3acdea7bcaa9d495c4f05378f0e621cc))
* remove chief ([d5f8ea0](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/d5f8ea09589d451519e42a21748f98dd45991e0f))

### [2.6.3](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v2.6.1...v2.6.3) (2022-05-10)


### Bug Fixes

* 轮播挂件 ([d30723f](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/d30723fec9cc804cf1d18ddcb8952ab0c0176b1e))
* 社区活动商品 ([07b8cfd](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/07b8cfd405ec3d432ccfb7c8d64677fe59e2b10a))
* 添加社区活动管理 ([a4daa18](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/a4daa18889f256a892086d46366f7c2902a970d1))
* 修复装修器附件商家 ([db52845](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/db52845789ce2e7f9bac35472544bf3b22c4e2e2))
* 修复装修器附近商家挂件 ([11822b5](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/11822b543f05ba3e47114896570d79219be1b61e))

### [2.6.1](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v2.6.0...v2.6.1) (2022-05-06)


### Features

* 店铺中心新增街道社区配置 路由配置 ([7380b8d](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/7380b8d975706f31e59ded624ba89b285acdd74c))
* 街道社区配置列表增加省市区显示 ([6ae793b](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/6ae793b9e9a24621b0a592cbd8e7728c79b6277c))
* 街道增加省市区 ([9e9ea35](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/9e9ea35ebbebaa062f5e01075bb1b94885d0d4fc))


### Bug Fixes

* 1、编辑街道不显示店铺名称 ([3901a46](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/3901a46e918663cd78a01eebeec9df6e550ae879))
* 店铺列表 ([969dbc5](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/969dbc5d8f1871e00dc5392e519083aa30cd3130))
* 订单批量发货 ([00e801c](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/00e801cd0e0f8b3e924bcb18b278f6b5bcb0d751))
* 批量发货 ([5d5f3f1](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/5d5f3f14c7b895c941c5833f76b3816901fd90b9))
* 取消店铺售后限制 ([1c0f2d3](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/1c0f2d38c77167429b1b79a3faaa0e7d5d0ea9ac))
* 热区组件添加H5链接 ([709eb4b](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/709eb4bbfeb47ee044cbb9e0673fbfa7762dffb9))
* 社区、订单列表添加搜索条件 ([75cdea3](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/75cdea3aa6f1b6ccc0142b983af01e903710a959))
* 社区街道 ([662ad43](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/662ad433a19cfe6837d9500c8a7e62d0556c91b1))
* 时间查询组件样式修改 ([f4f8ec6](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/f4f8ec6ffbaa0de43df30505dfb4a75ba0e05781))
* 新增。编辑居委关于地区的bug修复 ([e8f7f02](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/e8f7f026887cdea597ce54865e31584d5aade0cc))
* 修复备注 ([417242a](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/417242a550cfedc8306a261a3e74e966ad2b6429))
* 修复热区关联H5 ([8e2ed7c](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/8e2ed7ce9c75a5b7f4aaea94290b236328a23ea9))
* 修改订单搜索日期 ([880b80c](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/880b80c631c2a44004f8cf90c541574cd007fb3c))
* 修改热区H5链接 ([6aa439d](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/6aa439d9f8b37c728c3aabeb78ca502eff002405))
* 优化 ([3a207ba](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/3a207bae728b9cbee5da98516d08dae591dd93b0))
* vue.config.js 修改newpc打包目录 ([11da6d8](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/11da6d848d05ad7d5ac53e46ee7f2ac137eb6c4c))

## [2.6.0](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v2.4.5...v2.6.0) (2022-04-10)


### Features

* merge ([bc56dde](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/bc56dde2431e005b3cad0046a481d058c2fb35cc))
* test ([c3a0948](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/c3a09481c3558114a75f506b34330f4a6a368c5b))
* test ([af19934](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/af1993422d58d0b1e52df3cc313c931e78c3f0bd))


### Bug Fixes

* 导入导出问题 ([9762029](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/9762029958e1f79452c1ffd849554a97f9007c7a))
* 登录添加安装协议 ([a7ffd99](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/a7ffd99f5d1bb2fc6bc39d3b4419b2511013fd24))
* 分账添加导入 ([7bb052c](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/7bb052cd90f6dfee6d54494bb003aae89a50fd18))
* 更新说明 ([63fba57](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/63fba571ef4437b50027646b98173cb4e189e636))
* 更新logo ([ff1f5fb](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/ff1f5fbf2e7ccc0a3fe414ba4e499c886c56514e))
* 批量导出 ([49f4d33](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/49f4d330fd02b71b6150cdc6f8e111a5fe69ba8a))
* 批量发货 ([1bb425d](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/1bb425df415c7098ca1760cea2d7b70cd21a003e))
* 升级dialog ([d9f30e0](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/d9f30e06e558afb015fe3e4c339d8068cb927b0d))
* 添加登录类型 ([fcbf036](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/fcbf0361bf905c08b4eed004c842cd868435ec63))
* 修改免费版 ([37529b6](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/37529b6bf0e11673b98afcf81ed8204d0f7cfa18))
* 注释选品 ([6e37e05](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/6e37e059225b28959ecbae770143fb9efb66ccd6))
* merge 商品池 ([321564b](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/321564bfa1cddeb9caf2bce1c1de3b92ecc37372))
* Powered by ShopEx ([930815c](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/930815cb6988dfdaf988c2f7bfdea42642260aee))

### [2.4.5](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v2.4.4...v2.4.5) (2022-03-24)


### Bug Fixes

* 店铺商品 ([f8b974e](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/f8b974e1dee3e0b0826061cdfac7024d6b1858b3))
* 订单详情 ([b6b740c](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/b6b740c64b2ffd8ba367f567de2619c0b2aa11a3))
* 会员中心保存 ([119ea33](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/119ea3322f5226e5158144bd077e097bf9279df6))
* 积分规则 ([63f9109](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/63f91095e6a9be7502646b5ab3f24b2611dc3a37))
* 修改版本 ([8e7615c](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/8e7615c19b543d9dc927b8c737910c01fc5eca3f))
* adapay ([24bddf9](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/24bddf952253bc9909528f94e9c7868eb0fa0523))
* theme ([1f076ab](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/1f076ab297f68aac274735e8911ab10e23e198be))

### [2.4.4](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v2.4.3...v2.4.4) (2022-03-10)


### Bug Fixes

* 无法添加店铺 ([7735ab5](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/7735ab504dea14d39cf1b43aba14a121488d1f1a))
* 修改登录样式 ([f49839b](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/f49839bef509e0cc49e42ead54aba4cafabd2ac4))
* sp-picker ([b1ae6a0](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/b1ae6a003c0915b19ffd736efbff3738115175b3))

### [2.4.3](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v2.4.2...v2.4.3) (2022-03-03)


### Bug Fixes

* 订单详情发货 ([7938c37](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/7938c3762610b6f2b539c1140e6d6fb3be7949d0))

### [2.4.2](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v2.4.1...v2.4.2) (2022-02-24)


### Bug Fixes

* 添加商品二维码、太阳码导出 ([58e8a94](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/58e8a9448f2fa42e0e118a03b9798fd492ca461c))
* 修复小程序授权 ([e701283](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/e7012837206544fb6b6c5d5040d53980e0777e94))
* api request ([bb7c8b6](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/bb7c8b653d91687888ed30ddc1276f6aad9e0c28))

### [2.4.1](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v2.4.0...v2.4.1) (2022-02-18)


### Features

* 2.4.1 ([c0af35c](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/c0af35ca388b4b3ae1bcea46767b9ed0ba8e0feb))


### Bug Fixes

* 导入 ([266296b](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/266296bdc1772b3ea3db79a0cb4ef0907f220c62))

## [2.4.0](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v2.3.4...v2.4.0) (2022-02-17)


### Features

* 2.4.0 ([44c18a3](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/44c18a361699d847431eaa513be365beb02cdc29))


### Bug Fixes

* 调整菜单 ([55ef339](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/55ef3394ed9ed0c7c60a717dea28256f80be6cbe))

### [2.3.4](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v2.3.3...v2.3.4) (2022-02-11)

### [2.3.3](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v2.3.2...v2.3.3) (2022-02-11)

### [2.3.2](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v2.3.1...v2.3.2) (2022-02-08)


### Bug Fixes

* 版本号 ([74b4db1](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/74b4db108cf26c6f4ea3d6e97ca9c77ab2577922))
* 千人千码 ([92bdc78](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/92bdc78a86be65e8d3c4d87799eee9812b3de210))

### [2.3.1](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v2.3.0...v2.3.1) (2022-01-20)


### Bug Fixes

* sku图片问题 ([d63d524](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/d63d524d2f16a28cb1eb1a8fecb3e06793cd42ca))

## [2.3.0](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v2.2.1...v2.3.0) (2022-01-13)


### Features

* relase ([1298124](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/12981242711dd0880a1bb2f18f27eb63029c2ef0))

### [2.2.1](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v2.2.0...v2.2.1) (2022-01-13)


### Bug Fixes

* 添加相似商品 ([efea2d2](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/efea2d2833bbbb13ad900f00332357f77694e38a))
* sku多规格更新bug ([c273e6d](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/c273e6dfddace5259397efdab680a1bcb529edb9))
* TDk设置bug修复 ([2ca6a06](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/2ca6a065f6094fb8eabbe505d98bcef34aac5072))

## [2.2.0](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v2.1.3...v2.2.0) (2022-01-06)


### Features

* 升级 ([692191f](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/692191f10d2c207da5f62fec028584aeaf3d6192))


### Bug Fixes

* 修复商品规格切换重复生成 ([93ed7e1](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/93ed7e12fbdafc9d13155b920a5e888d83929a41))
* 修复新增商品价格问题 ([cc16523](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/cc165237515e5c54c8b14d69a00643f0437549e6))
* 修改切换规格重复生成 ([da06d74](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/da06d7478098c1028203df8f2c005ff6d5a71a12))

### [2.1.3](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v2.1.2...v2.1.3) (2021-12-30)


### Bug Fixes

* 修复但规格价格*100 ([95a75a7](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/95a75a7efc84a62c6a00301328b5af7ecd49fee5))
* 修复商品规格 ([f7f05ed](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/f7f05ed3742fb40f3a1050ecf203df382e808f5e))
* 修复商品列表刷新问题 ([b299ca4](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/b299ca4998bfef9bfd6035a2d83e80edfdb3ac90))

### [2.1.2](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v2.1.1...v2.1.2) (2021-12-23)


### Bug Fixes

* 修复商品管理页面视频 ([b2c274c](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/b2c274c8d4b00db7a4cd57a764b9464f369be7ff))

### [2.1.1](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v2.1.0...v2.1.1) (2021-12-16)

## [2.1.0](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v2.0.5...v2.1.0) (2021-12-16)


### Features

* 附近商家 ([1c4b90c](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/1c4b90c632f23a55a65ef24e771539e2733b8540))

### [2.0.5](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v2.0.2...v2.0.5) (2021-12-16)


### Bug Fixes

* 兑换券创建失败 ([ad7782f](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/ad7782f850fcef2108107bb01c1286d9d0a10e99))

### [2.0.2](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v2.0.1...v2.0.2) (2021-12-01)

### [2.0.1](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v2.0.0...v2.0.1) (2021-12-01)

## 2.0.0 (2021-11-29)

## [4.20.0](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v4.19.0...v4.20.0) (2026-10-23)

## [4.19.0](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v4.18.1...v4.19.0) (2026-10-16)

## [4.18.1](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v4.18.0...v4.18.1) (2026-10-09)

## [4.18.0](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v4.17.0...v4.18.0) (2026-09-18)

## [4.17.0](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v4.16.0...v4.17.0) (2026-09-11)

## [4.16.0](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v4.15.0...v4.16.0) (2026-09-04)

## [4.14.0](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v4.13.0...v4.14.0) (2026-08-21)

## [4.13.0](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v4.12.0...v4.13.0) (2026-08-14)

## [4.12.0](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v4.11.0...v4.12.0) (2026-08-07)

## [4.11.0](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v4.10.0...v4.11.0) (2026-07-31)

## [4.10.0](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v4.9.1...v4.10.0) (2026-07-24)

### [4.9.1](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v4.9.0...v4.9.1) (2026-07-18)

## [4.9.0](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v4.8.1...v4.9.0) (2026-07-17)

### [4.8.1](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v4.8.0...v4.8.1) (2026-07-15)

## [4.8.0](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v4.7.0...v4.8.0) (2026-07-03)

## [4.7.0](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v4.6.9...v4.7.0) (2026-06-26)

## [4.7.0](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v4.6.9...v4.7.0) (2026-06-26)

### [4.6.10](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v4.6.9...v4.6.10) (2026-06-26)

### [4.6.9](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v4.6.8...v4.6.9) (2026-06-26)

### [4.6.8](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v4.6.7...v4.6.8) (2026-06-12)

### [4.6.7](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v4.6.5...v4.6.7) (2026-06-09)

### [4.6.6](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v4.6.5...v4.6.6) (2026-06-05)

### [4.6.5](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v4.6.4...v4.6.5) (2026-05-29)

### [4.6.4](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v4.6.3...v4.6.4) (2026-05-22)

### [4.6.3](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v4.6.2...v4.6.3) (2026-05-21)

### [4.6.2](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v4.6.1...v4.6.2) (2026-05-19)

### [4.6.1](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v4.6.0...v4.6.1) (2026-05-16)

## [4.6.0](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v4.5.4...v4.6.0) (2026-05-15)

### [4.5.4](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v4.5.3...v4.5.4) (2026-05-09)

### [4.5.3](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v4.5.2...v4.5.3) (2026-04-30)

### [4.5.2](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v4.5.1...v4.5.2) (2026-04-29)

### [4.5.1](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v4.5.0...v4.5.1) (2026-04-24)

## [4.5.0](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v4.4.2...v4.5.0) (2026-04-17)

### [4.4.2](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v4.4.1...v4.4.2) (2026-04-10)

### [4.4.1](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v4.4.0...v4.4.1) (2026-04-03)


### Features

* **i18n:** sidebar menu locale, invoice keys, and related fixes ([8d82817](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/8d82817dd398cde0186096b68f486d765cef0f7a))

## [4.4.0](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v4.3.6...v4.4.0) (2026-03-27)

### [4.3.6](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v4.3.5...v4.3.6) (2026-03-26)


### Features

* configurable document title via VUE_APP_PAGE_TITLE ([0bc82d3](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/0bc82d3b8cbf0122541c8bae25648e03d19e7292))

### [4.3.5](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v4.3.4...v4.3.5) (2026-03-23)


### Bug Fixes

* **decorate:** cap slider dialog preview height with viewport-based max-height ([2f20aeb](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/2f20aeb5d11fb84ce9d2afdf5a117ef4fb50ae25))
* **decorate:** show page settings header for custom page scene (1004) ([32bf2ae](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/32bf2ae4948f37bc52b7c997567610959fbc0e22))

### [4.3.4](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v4.3.3...v4.3.4) (2026-03-17)


### Bug Fixes

* shipping template form encoding and sale category customize_page_id ([281b471](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/281b471e4357d047d7d30cc7f09e69a887214a62))

### [4.3.3](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v4.3.2...v4.3.3) (2026-02-06)

### [4.3.2](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v4.3.1...v4.3.2) (2026-02-06)

### [4.3.1](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v4.3.0...v4.3.1) (2026-02-06)

## [4.3.0](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v4.2.0...v4.3.0) (2026-02-06)


### Bug Fixes

* **scope:** fix some bugs ([772a935](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/772a935276063e8a3984eac500e8e88569af45bb))

## [4.2.0](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v4.1.0...v4.2.0) (2025-12-29)

## [4.1.0](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v4.0.1...v4.1.0) (2025-12-09)


### Bug Fixes

* **7484:** valid Store ([ce6f095](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/ce6f0953088c21e91ca4d5c56128538859b3f9cc))
* **7512:** delete App - Points Mall ([216a78a](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/216a78aa9078c26d64a556f13e170162ed27cbb8))
* ar-dropdown-ui ([07518dc](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/07518dca82db63b577ff266478bcc8f0f009c564))
* article\&icon ([d757dcd](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/d757dcdb90d3e3f1740600d0551ffd194ff5b627))
* autocomplete ([f8a4ed8](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/f8a4ed871233a83f99ef546f43877935c89312bb))
* content\&icon ([3a72650](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/3a726509b009e5ca22fef6b873b2bf7eb21b2e27))
* coupon detail ([7022913](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/7022913b8e5426e1f8f9b893df50bbedddcf2b86))
* delete coupoon ([01d6990](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/01d6990700a68bc5a1c4ead565024c59753b3c71))
* delete user-version ([74186cf](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/74186cf995936fb228403bd5cf4bf50f5365dcd4))
* delivery ([075a2c5](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/075a2c5e011be9dcacfc48551af7cdeb403c901d))
* distributorself ([abb5968](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/abb596850e1e8b03dd480889a2131066fd841058))
* **ECX-7468:** sku ([b4e35e9](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/b4e35e9941863e281b2ae17349b3fe024521a032))
* **ECX-7520:** switch ([dea0038](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/dea00388b93cbbd52c29034d1aff3871df17f7fd))
* **ECX-7536:** cost_price is required ([7eeedb9](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/7eeedb9f1661df6a5fc49f7a4c55392ccae5fca3))
* **ECX-7537:** coupon delete tips ([3aba4eb](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/3aba4eb4a6048e0ceb8f009571a3dc8abba25f46))
* **ECX-7538:** coupon Mannage ([ad0d43a](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/ad0d43a6bee173988a1c29447ce2b35c1fd4bf0f))
* **Fixbug:** fixbug ([6436ad1](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/6436ad1a16310195b06ae3b28b4d439eec5549c2))
* global Multilingual Attribute Settings ([95663bc](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/95663bc8a40fc2ca46bd66c24acbbcc8c4e659c5))
* goback ([1c78d54](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/1c78d54c607e6a85ccda0c6a52d770f7acddcf4b))
* i18n ([337516d](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/337516dc7881e4f2875acfd02d378a2f34877766))
* i18n-style ([1cd3fdf](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/1cd3fdf4742dd1d9d6bf3ae70c83ebbde33a85fb))
* icon ([9155afa](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/9155afad7e0030645e611ab1a515fb941c88d177))
* language ([ecc0651](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/ecc0651d667c0ddd8533deee84d174cc0076fd57))
* loginPage ([16ca70b](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/16ca70ba79fac11cea6e4d1da198d52e9194c18d))
* map-setting ([f0803f1](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/f0803f1a031bb021e3da9c72a9ca9b69be96ecee))
* **package:** update package ([182f3b8](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/182f3b8abdb1ecd2e7830d814f2478d2f466880b))
* scoped ([e2f060b](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/e2f060ba98403118bd56fba3420358ddcfd726c8))
* **scope:** update dockerfile ([cdf19a1](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/cdf19a18237f59f983d833fa6385b5712acd7384))
* skuSelector btnslot ([cbcf4e8](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/cbcf4e833e6bc2d92952b0876d9cc5296dadeb55))
* template reset ([22276ae](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/22276aeb1e848c271d04a6dbbf09cd8ca311daf5))
* translate ([e7989ee](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/e7989ee21d09a3b23ad8b707cf0f57d190b782ed))
* utils ([2e064de](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/2e064de67d95174d0ad8dada43c9b616de3dd4a8))
* webpack-auto-i18n-plugin version ([a495f4c](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/a495f4c471105d5bc3c2f350ddf5bd12c35c8b04))

### [4.0.1](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v4.0.0...v4.0.1) (2025-12-02)

## [4.0.0](https://github.com/shopeX-2002/ECShopX_AdminFrontend/compare/v3.26.0...v4.0.0) (2025-11-18)


### Bug Fixes

* 处方药未显示 ([c4962be](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/c4962be34e6e439811e30c8bda1b163102d83163))
* 调整字数大学 ([1b6acda](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/1b6acda4d8ac1b845890f05d1334fb3543e687e2))
* 翻译 ([aec3bd9](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/aec3bd99a5fd4f4b0e6654340a3aa9906a3f4018))
* 更新翻译文件 ([8a4c17d](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/8a4c17d957de64010f35134b3ab942bee4f66e9f))
* 供应状态可售不显示 ([786f0e4](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/786f0e4a333b81359761c73edc5ecafcca0b646d))
* 商品导出 ([7f8a433](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/7f8a433e3c614576c84f195c09a6132b47ba9036))
* 添加开票设置路由 ([cffe2a8](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/cffe2a83a8b5858ccda2a82b3366153fe0948573))
* 修改积分商品导出\&供应商商品显示删除按钮 ([99cc1f8](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/99cc1f82d2a6d6266d7bf4e515c1d825ec4a9593))
* 针对英文内容样式进行一些优化 ([b14fb79](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/b14fb7996fb5a6a25462c891285661ab25d6010e))
* **custom:** 商品名称字数100 ([8bec50b](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/8bec50b8b2a61e992b98d579929bc759e2bf8203))
* **custom:** 制定商品 ([411d8a0](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/411d8a0b2ebb29d0be80abaea00288114aec6981))
* **docker:** docker ([1b93dcf](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/1b93dcfb1a0e1a1ec929171ea70991bacdb59229))
* **dockerfile-atlas:** dockerfile-atlas ([84e12b7](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/84e12b7f2e82e561d13710decb5fc9440af20830))
* **ECX-7173:** 供应商-审核中/审核通过/可销售不显示删除按钮 ([5119a5b](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/5119a5b96deca842e32d28262ae2db3d2fbc7af6))
* eCX-7447接口有空格 ([200a4c0](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/200a4c06a7daef9d2a3ceb07b46aef7e0be17c86))
* eCX-7450 ([2cff85e](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/2cff85ed75b230579b8e747236667edb4c8f7dcf))
* **ECX-7452:** 返回上一页刷新 ([0797f8d](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/0797f8d54f2cb0bc9a4dd9347769e8bac3f39dec))
* **ECX-7454:** 修复删除最后一页数据有问题 ([c755395](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/c75539520cd53cfd544eefe6720c9fdb721de1a8))
* **fix:** 登录页改造 ([a7d0743](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/a7d0743522f763523b79e78e86f5590d429007bb))
* **fix:** 更新环境变量 ([1624ffc](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/1624ffc1c10a84cc4352f684e6e2bd9d5d2ad3ef))
* **fix:** build ([94aecd6](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/94aecd69a86af3cc610171a75871a02efd30c110))
* **fix:** build ([c4acf8c](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/c4acf8ca613d29b38ec0a5d9c33a81dc45959db6))
* **header:** 添加产品名称 ([d61f104](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/d61f10403b03f600e800cc85740d0b596fad68a5))
* **package-lock.json:** package-lock.json ([4c44f26](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/4c44f26872cc4b12191a3f58bfca7267af3365ad))
* **package:** 修改package.json ([80ce5b4](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/80ce5b47bcbd364d9b5d5623d58f4e6cf4507ac0))
* **scope:** 更新主题色 ([ae84964](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/ae84964df02eba7c2449abfda130f4b3942b1ff0))
* **scope:** 修改logo ([f459520](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/f45952081d23876cee385bbca82cc9fdf94a307d))
* **setting:** 短信服务Tab切换白屏 ([ae2a6c6](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/ae2a6c6f2e2218e688f9c7a8a13282f02accf3ac))
* sp-form的label-position支持外部传入自定义 ([f65311b](https://github.com/shopeX-2002/ECShopX_AdminFrontend/commit/f65311b50b30c3ecc0a75f3711ca39f0e0881656))

## [3.26.0](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v3.25.0...v3.26.0) (2025-11-03)


### Features

* 导出发票订单改动 ([24af97a](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/24af97a0776a7da0b968765f3e5b72ab5c29aa16))
* 订单详情更新导购信息 ([63edb8c](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/63edb8c9946a63031fe9d5346261da976cfbf480))
* 订单详情开启达摩隐藏获得积分 ([0c4d4f2](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/0c4d4f2758b86d4dfca70f5e692b823d1e8b5d80))
* 订单隐藏配送状态和配送费 ([c759e09](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/c759e093a710f2ddc9e6b42c52447b57c1a57bb0))
* 发票详情增加税率和规格 ([23b993e](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/23b993ebc77dad9363ed45f341ee6d8d88c9fcdf))
* 更新店铺规则 ([44d5f1e](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/44d5f1e3c9e0eb548d585d01220e117dbd5c953a))
* 更新订单列表展示 ([40cef01](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/40cef01fe7a827fee78c5b60f807306876ecbb4a))
* 更新订单筛选开票状态 ([d6123f6](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/d6123f66c32884977699df5adaca79e28b9203ed))
* 更新订单字段 ([d50b34d](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/d50b34da758dbc81786fe9f59f976ff5b147177d))
* 更新积分抵扣运费 ([86e33bb](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/86e33bbc6be595c280d7bf74abdab47c801356d2))
* 更新积分商城富文本展示 ([4548bcb](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/4548bcba0da9732c5f19dfe648793d946ae33bd8))
* 更新进店规则样式 ([183b18f](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/183b18ff699d927e079fc37d44cc10ba1ba4f73e))
* 更新千人千码配置 ([04de978](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/04de978f1f25767b5722f74b636efc7cdd1d0ef4))
* 更新千人千码配置 ([174d6c5](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/174d6c50dd82910788b9ab21520f72d4774e50a1))
* 更新商品同步 ([04db30f](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/04db30f22a4ba1249ab42e73a1c79fe9574ae21e))
* 更新申请运费字段 ([ea68618](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/ea686186e9967c9dc96b141534d00b084b4010f2))
* 更新详情按钮 ([05fd6d0](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/05fd6d09f4075b461e88f575975b9f8d86466048))
* 更新选择搜索页面id ([f086071](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/f086071a21c2cba6014ac4b5bfdf81f526bd082a))
* 更新config配置 ([b85091b](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/b85091b304e5cd7c83e72e4c5d9c9ca91bcbc26d))
* 更新picker-good样式 ([f49ca72](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/f49ca72294eeb2ce3857a262fa2e89a7da8b2296))
* 规格计算 ([dc73053](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/dc730536318f0f4430b93f481c5bea77539d5b71))
* 还原会员等级改动 ([d889c1e](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/d889c1e328d0edc442c11a2a6a362519eb7afbe2))
* 会员等级说明改成富文本 ([73333b1](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/73333b1c7d1b73e24f06bf1da2b8cb21f3312b4e))
* 会员详情改动 ([1d2f3a2](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/1d2f3a2b1e62aa1f56b28732caf0ac66a917f4de))
* 积分订单增加字段,门店商品管理增加loading ([77fea30](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/77fea307efb64747ba1fa30f7d595cfee428f7e1))
* 监控页面改动 ([e2865f3](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/e2865f33dd27fdf62d8392d97771f900f61bdb4b))
* 配置查看更新跳转地址 ([b3002e5](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/b3002e5bb178eb2fa634102a865070bbd611dab0))
* 千人千码pc端合并 ([4563945](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/4563945f82771c70791ec132c10e1873d04c6b36))
* 申请售后增加运费项 ([391aa1c](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/391aa1c31d7a0431118676989a93f74b77257d1e))
* 售后订单聚水潭改动 ([6907efa](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/6907efa340315e6840ce4167d71a1276feeb1fac))
* 淘宝同步优化 ([560e895](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/560e8954b6ddb24103855590204a3bd23db3f424))
* 淘宝增量改动 ([a8f157f](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/a8f157f85c0418714dbbcbcebcb1124f4268f082))
* 淘宝增量需求 ([b7f1209](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/b7f12091cc94b671371d199246deedae7825be43))
* 文案改动 ([b10bfdf](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/b10bfdf61981e85d9723b3740246821246f5f71b))
* 新增进店规则 ([ceeda3f](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/ceeda3f139ab4f12408cd9f74bf1a3c685865714))
* 新增pickerlink值为search ([bc0fcf2](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/bc0fcf2f5210fb02fad9792e5fce6f3ad40ccdc5))
* 修复会员接入达摩显示,单规格发货时间bug ([550cda7](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/550cda7a7ae247a695754ba5b005c549dd667b04))
* 修改打包配置 ([8239b82](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/8239b8229d0d4280f7f5fa8bd8d61b9a39797987))
* 修改打包配置 ([be6e4d1](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/be6e4d18163dac1bef0bf73484b6bff8f8e235fc))
* 修改装修样式和商品详情样式 ([ae4edfc](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/ae4edfce74a7f6216f199fd44f7ef7fe92473e94))
* 隐藏淘宝同步商品入口 ([72ff284](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/72ff284c86f8329c0834850e8b7ee491ea5a6c21))
* 优惠券增加详情页面 ([d6de0ed](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/d6de0edbc43af70e17ae10abf241e89ce2cd7681))
* 增加全选逻辑 ([c7c05a8](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/c7c05a8e84923fb80a59fceed5e0796d3857c37e))
* 装修优化 ([c350229](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/c3502292548f0292f7d0e221b260a12a79fdea00))
* 装修优化 ([6a6cd7f](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/6a6cd7f8883c22aa451fd9eb06babdd25f20b3ca))
* 追加 ([6bb7889](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/6bb78897715efb4dc3b8ccf7603114ad4651f3c9))
* pickerpath增加客服 ([3471bc2](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/3471bc2344cefffeefcdad364d5a73bfe093e269))


### Bug Fixes

* 导入 ([47f816b](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/47f816beb8bb9701adb4ea3d2ca5b3d90bf7c78b))
* 订单列表增加导购选项 ([53f051f](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/53f051f2a0a4895fe849f68a7721b9a22e1d7997))
* 更新导入商品查询 ([3a8a693](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/3a8a693aa97c06e1b764af2a343b0c14e23978d0))
* 会员和模板改动 ([f981e7a](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/f981e7a501239fd1f2f1e90db2433d249e65b94e))
* 兼容 ([3202db1](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/3202db1b63722131cd369bf95623167b00afcb15))
* 删除无用的支付方式 ([bd506cf](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/bd506cf2cf6f442cc47b63873a78c2c3c9969041))
* 删除自营商品重复字段 ([38a2354](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/38a2354b9e889e51b3aca3a50fbdfa83764d5793))
* 商品详情视频兜底 ([185b144](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/185b14499f9f004679d85c89a99cb2cb7d312b1d))
* 商品详细兜底处理 ([93d192b](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/93d192b268814ac1a8c686100c3e9660ec722962))
* 添加开源注释 ([54880de](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/54880de9412f2c3b764c364d41546cc206d7c677))
* 同步店铺进店规则 ([f0057fa](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/f0057fa0397a459d388fe33bb8e85e95930ccf06))
* 退款支持运费输入0 ([a674083](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/a674083352fe3254d4dda0c779fe04b94dfa7274))
* 修复订单列表导购显示 ([1670e7e](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/1670e7e71deaabe785fd61cf61adf56661309b10))
* 修复订单详情运费展示错误 ([d1fbbcf](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/d1fbbcf8fe6b98f492a290e2c3b5dd962b4492f2))
* 修复规格编辑 ([4448f93](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/4448f93f0dff1eb7a1d290b54fcf1245a16fabc9))
* 修复规格错误 ([6900888](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/69008880592d1718f20da271283b07c8f878560f))
* 修复规格错误 ([ed4c457](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/ed4c457889c98f356100b1097884e6513e558a2f))
* 修复规格属性展示错误 ([bcb13d2](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/bcb13d27ba2d131e29e289f3cabb06b2aac45c30))
* 修复规格文案不显示 ([ba96909](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/ba969098c82345588d5be7b73928bbfbe2c2d77e))
* 修复规格展示多余 ([376b625](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/376b625c06c634003f5f715971eb335e29a02048))
* 修复后台bug ([92882b2](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/92882b2558fb9edbc680f6ebe6a94ffcd0e35790))
* 修复会员背景图无法编辑 ([ae09782](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/ae097829e44b58cb8c8e9fe2a6be22a27db6958b))
* 修复积分bug ([4cd0786](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/4cd078678ec72fad3f50fdb94ce0e6de0efd59d5))
* 修复取值错误 ([df7b51c](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/df7b51c83a6f45f85d5eac9e5698702a5ebdae4b))
* 修复淘宝商品同步bug ([31a1944](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/31a19444ddf759791ae2aed9740416d31f2f7003))
* 修复淘宝bug ([eb2cc59](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/eb2cc59fd9d1a60ed7b3327c069ec7f45850a6c7))
* 修复选择页面错误 ([05ac9c0](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/05ac9c0d8fc3e3ae1abca9e02cf9521bc92924d7))
* 修改打包配置 ([c3e79e6](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/c3e79e68e342053dec02ba25e19f2b0f5a8399c0))
* 修改装修bug ([76801d4](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/76801d49f1e86aeec37bd328f7613c9309564bce))
* 运费总额增加积分抵扣 ([fe289cb](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/fe289cba0c8cc83d68c6b3d0d7a071ce5c84dc64))
* 重推开票,删除税率配置,装修商品显示积分 ([d1ca5ae](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/d1ca5ae29ead91cb885bb49ceac22977801cac87))
* **ECX-7395/ECX-7420/ECX-7377/ECX-7418/ECX-7424:** bug修复 ([f3d1fe5](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/f3d1fe5e479cd9caf19d6f157298d42b4be69484))
* **ECX-7418:** 导入 ([8256bb2](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/8256bb2bd28b5e652fbaba805dc932846d7a5ce1))
* **ECX-7438:** 软文列表搜索 ([ce6501d](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/ce6501d74a5dbfde84c435b87b48b557a5e44382))
* **update package-lock.json:** update package-lock.json ([5185753](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/5185753efa370fd323c4dfce2bc87967379d70c2))
* **update package:** jugglingdb-nano ([2430f9b](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/2430f9b877df58deff04e2f0722292127b8f7041))
* **update:** dockerfile ([2419277](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/2419277abc67a27bd009e4f242b8723b09284926))
* **update:** package-lock.json ([d02b6e3](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/d02b6e3ab7f75e3f0b32a63aad2517fbb49fc57c))

## [3.25.0](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v3.22.0...v3.25.0) (2025-11-03)


### Features

* 部分还原 ([40f65d2](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/40f65d2cc5ab4de757a64a93395555dd660408c0))
* 店铺隔离 ([45da49d](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/45da49d83cfd3be4819a8d6805ddaaeec7a00796))
* 店铺隔离 ([5f58a22](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/5f58a22577332d49b0ebbb6bea5d423b6082f605))
* 店铺隔离配置 ([dbd23c5](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/dbd23c5dc95c6092f0589b2e3079477eb44cd264))
* 多语言 ([65819da](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/65819dad1dd25278a7fd288532f37a8d596c34aa))
* 更新积分商城富文本展示 ([cad0f41](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/cad0f41103ac55fbc66811b7f0cb3f0d197f6b1d))
* 更新选择搜索页面id ([ddd01b7](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/ddd01b77a71f892a76fbc0bec8a9aa73ae074c66))
* 更新picker-good样式 ([6879ec2](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/6879ec29e8684e810943c733701c7fa140e181c4))
* 会员等级说明改成富文本 ([6102683](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/6102683fa5c5fa4f1a182d9a223dd3d0f644266c))
* 会员等级说明改成富文本 ([337e171](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/337e171cc07e14409665e8f6b7a8ac79056b07b7))
* 配置查看更新跳转地址 ([864189c](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/864189cf6d41e69f851826f34d622f5df9ea0dec))
* 新增pickerlink值为search ([7cbeb38](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/7cbeb387de9967eebdd6d0465bb1c96a286fc0ff))
* 修复会员接入达摩显示,单规格发货时间bug ([0dd9c58](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/0dd9c58eabd62a72ea8e84baa3ed22f3ea818dc9))
* 修改打包配置 ([03f90b3](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/03f90b33910489ce4010fd99861352c8e6f554cc))
* 修改装修样式和商品详情样式 ([cf89ffd](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/cf89ffda25b798a66b8e926c900c88073e1f509e))
* 增加全局的多语言字段,支持finder插件参数 ([4538d8c](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/4538d8c9816ea1c3b49519db14d2a4cc03c091f4))
* merge language ([e3edd94](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/e3edd94716fe7c539c48432837df76e6b71d634e))
* picker-goods改动 ([f72ecec](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/f72ececd3c928f1738f7306e8ee72f6e1b66e3d9))
* pickerpath增加客服 ([43894ed](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/43894ed523b7c53e3a6e63ca882a375d02df042b))
* pickerpath增加客服 ([02335f7](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/02335f7b093929f2372d5dcf3825d2e3aa7e0f68))


### Bug Fixes

* 1015bug修复 ([af73d73](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/af73d732a6b07d79ae8978e39ac8ad2f8ca532a4))
* **菜单数据多语言适配:** 菜单数据多语言适配 ([5c825d5](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/5c825d5e72019c252de47065924e5d4939defd0f))
* 插件更新 ([e18accf](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/e18accf5a1b396366e5303ae8cd73c37a54c15fb))
* 店铺商品-状态查询 ([3cf2a01](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/3cf2a010479bdc6f990b1df1cd5b62b1919cc86d))
* 调整 ([93243b6](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/93243b68b2ac99eccb8488d9b5f52b01f5b1ac8d))
* 多语言整合 ([9ad310d](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/9ad310d2dc0c006fd103c370392a8396cf33a4d5))
* 发票权限调整 ([9bc232b](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/9bc232b12951c074307f38d2f6f57d11b1245a92))
* 分类删除icon丢失 ([a7238ae](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/a7238ae7c73bb7f14046b445ec8b06c55810ab74))
* 供应商商品删除按钮展示逻辑修改 ([aec7a1a](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/aec7a1a00786587e2d518e679fac4e90857f4e6e))
* 会员和模板改动 ([b0c87ff](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/b0c87ff672f3867100ae293429b13a51551fc1d5))
* 会员和模板改动 ([491fc3c](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/491fc3c9e5d6811cf46700df601ef5509714d5fe))
* 兼容 ([3202db1](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/3202db1b63722131cd369bf95623167b00afcb15))
* 进件菜单路由 ([2834182](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/2834182ef203703fcd494867091a7f331a7ff966))
* 开源需可 ([b728338](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/b728338025cd8be79a7b2670e02f11067a4e2307))
* 开源logo替换 ([a9625da](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/a9625daf02eff6d6c9979b4defb3f62d876f31d0))
* 删除无用的支付方式 ([bd506cf](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/bd506cf2cf6f442cc47b63873a78c2c3c9969041))
* 进件菜单路由 ([2834182](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/2834182ef203703fcd494867091a7f331a7ff966))
* 开源需可 ([b728338](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/b728338025cd8be79a7b2670e02f11067a4e2307))
* 开源logo替换 ([a9625da](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/a9625daf02eff6d6c9979b4defb3f62d876f31d0))
* 删除自营商品重复字段 ([933c965](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/933c96538d23f9d8d097f0fffa80a0e5ed614e0e))
* 商品列表列表顺序修改 ([48ab7f8](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/48ab7f8c4adb6cc0abf6affd2452909f88e1af98))
* 商品详情视频兜底 ([5c86ac3](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/5c86ac337b8722d1a79495d35cd1d6a4e590eaf9))
* 商品详细兜底处理 ([38815a1](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/38815a1bb94dbfd1af95509953ed0a472d4d570e))
* 跳转 ([241b689](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/241b6898d911ed7a888a171f6ae0cdc3f27b6894))
* 修复分类 ([21d3052](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/21d3052a8731cdbd44912ae9f5963a25b324c14f))
* 修复后台路由问题 ([6448f9e](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/6448f9e632b89c5e07d37d1731caede7708905e2))
* 修复后台bug ([186ee71](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/186ee71ceaa8942c352f417a567c60ed6af88c48))
* 修复会员背景图无法编辑 ([17cf457](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/17cf45733e4261e8007149a0df8a8fc104854f06))
* 修复会员等级保存错误 ([c22b13e](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/c22b13e488f2c0ceb810ba02af759d050434d93d))
* 修复会员等级无法选择背景图 ([8f71052](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/8f710522e65b9b9073ce7b6ea77ed1f3b2e0075f))
* **修复会员注销保存按钮:** 修复会员注销保存按钮 ([fa8731e](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/fa8731e8bcc8f51ba1e729ebd412a24b8c6ce102))
* 修复积分bug ([fec39f2](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/fec39f2ef6f7c7b8127ffb7263fdd1d1d2535305))
* 修复取值错误 ([77855b8](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/77855b83b1f7f66bb48225e90317483b41449c2d))
* 修复一些标品的问题 ([8ec9324](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/8ec932496c917a191d529408c14acbe4fbdcb5e2))
* 修改供应商路由 ([586655b](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/586655bb1f679b8f014e42712a4710c4497cabb1))
* 修改装修bug ([6cca07a](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/6cca07a5a9ab3afb8f2110c129b88c268dc5cf96))
* 修改dockerfile ([e725a7c](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/e725a7ccc812f0a54ff476e114072b967de0a569))
* **页面装修:** 页面装修路径修改配置项 ([b088214](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/b088214e324dec59666bd3c71fe842f87edcf941))
* 医药商品审核状态恢复 ([a51dd32](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/a51dd32c56ea83f687ac401323cf696e872730a7))
* 英文模式-富文本-图片-上传按钮不显示 ([5de04fc](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/5de04fc79162f0f8615fe98f966ba253105d6546))
* 优化多语言 ([d1957a9](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/d1957a9f77815a3a9b6222c6f839943d780ad97a))
* 语言包 ([63d8142](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/63d81421124f305d426ce485289f14b1821bbf39))
* 支付开启-显示未开启 ([123fa0e](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/123fa0e565fe5f30087e8ca8b04fb838f60ecbc3))
* bug ([e8e7a62](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/e8e7a6213f7b41ceb12d5175edd6cb2d0c4554fe))
* bug修复 ([de34121](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/de341213646706ad6ee1b167ad6718c924c9a604))
* bug修复 ([5d57b1a](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/5d57b1af9333c8ab51e912b626845a0158498137))
* bug修改 ([70ba29a](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/70ba29a84860918569ee09e9b12e5cab2808d5d4))
* **custom:** 按钮样式 ([a9c1c9f](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/a9c1c9f672ba07f8fc61653460b250f219ac8f90))
* **custom:** 订单列表页售后按钮 ([39daa75](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/39daa75fa9b26aa7aec6ff1900f689de375a786b))
* **custom:** 发票权限校验 ([0556b33](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/0556b33d5f29b70e1ff43ff6d1203dbc9ac3cd9f))
* **custom:** 分类页平铺展示 ([b27c74f](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/b27c74f758df666d898451db453a9ce29e24f4e7))
* **custom:** 供应商bug修改 ([87797f3](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/87797f3ff0ed6450527fa55f80d0f2688ffd5da8))
* **custom:** 会员自动化营销优化 ([36132a2](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/36132a2e1dbfd31928a6c4122bb8ffb0b1f52407))
* **custom:** 门店商品管理操作库存/sku列表分页不改变 ([2f7613d](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/2f7613d06a1a6616849b22173634c84c46db92f6))
* **custom:** 模板装修添加挂件id ([40e926c](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/40e926ccc4af2adc4797b951bd11220c62383c12))
* **custom:** 商品处方药兼容 ([13b2d19](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/13b2d1939d4ead9dd4bd7d032e4bd086fb00f936))
* **custom:** 商品管理增加供应商审核结果 ([28ae2e7](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/28ae2e7c9695eccb8d1980e24b520d86711991f8))
* **custom:** 上传文件bug ([496708d](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/496708da4fd027caa57fe7c04441cc134cd7d7ab))
* **custom:** 脱敏审核表单样式修改 ([15c42b9](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/15c42b903e54e64eefd1ef84552df243b38c3c2a))
* **custom:** 销售分类投放修复 ([e516ee3](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/e516ee339db42627679f82760210ab66e6671a7b))
* **custom:** 修复管理分类图片展示问题 ([2480f55](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/2480f55dcf4a04705b3deae559128209a00979df))
* **custom:** 修复模板操作按钮不显示 ([f349038](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/f3490383cbcc0703567b81e42a6743b4d90ca91a))
* **custom:** 修改提示文案 ([3e90f70](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/3e90f7097555d86a2af874c663ae0413f2af35f6))
* **custom:** 隐藏订单列表订单总金额（¥） ([93da435](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/93da435a2beb218c00f678c1c1f073e13e0fa063))
* **custom:** 优化多语言 ([4677986](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/467798637305608ec5f7689e9e212e1e29914b50))
* **custom:** 优化自动化营销配置页面 ([5ab9cfb](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/5ab9cfb1015d38d96c1d77815acf1bbe421e97a2))
* **custom:** bug ([d15d45e](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/d15d45e7ab379d40451da09294a084272503039b))
* **custom:** eCX-7026 ([bc48fa6](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/bc48fa6fec72fca487e0ad8d06bc769cd8c2cfac))
* **custom:** eCX-7026 ([b0d2c07](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/b0d2c0704a926d444e99f5c3d915e79f84f96ba2))
* **custom:** eCX-7059 ([0c35bdc](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/0c35bdc0ac68b48b497def51ac8473cd950add57))
* **custom:** eCX-7115 ([5daeae3](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/5daeae3b71b2a192343f4c25e773234cc2daaac0))
* **custom:** pc装修 ([7d54857](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/7d548573e6b9bcee9ee23e9348af1a49497da8c9))
* eCX-7168:供应商端-商品/库存导入 ([3dc7a4a](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/3dc7a4ad763757abac1c46a022d07170ba6f9bd2))
* **ECX-7214:** eCX-7214:分类不显示 ([c9d704c](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/c9d704cd7cc04401ae8daa0939992636b715d4b5))
* eCX-7245\ECX-7239\优惠券-投放 ([bf5e899](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/bf5e899f6a7dde1ff4135005317a15e0908004ca))
* **ECX-7360:** eCX-7360 ([638cc8b](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/638cc8bc696b441c9ba69ab5e5444ccfe97bc6ba))
* eCX-7365:跳转404 ([6270979](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/6270979e03cf728a68cb09cb77328f38bedf4e12))
* eCX-7378删除slot标签 ([3ba158f](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/3ba158fd03e57a81a5627ec8c9bcae980bc88868))
* eCX-7384:活动时间 ([d0fa596](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/d0fa5967a218fc373d55fb34cafc0c44913d0562))
* **ECX-7395/ECX-7420/ECX-7377/ECX-7418/ECX-7424:** bug修复 ([f3d1fe5](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/f3d1fe5e479cd9caf19d6f157298d42b4be69484))
* eCX-7411:弹框空白 ([ebe1a3f](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/ebe1a3f29f4d8bbaf100cbdeb04a0bfbcfb3e9df))
* eCX-7414:添加用户名 ([01a6230](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/01a6230dedead0abd12e36979b0c79b50d126180))
* **ECX-7418:** 导入 ([8256bb2](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/8256bb2bd28b5e652fbaba805dc932846d7a5ce1))
* **ECX-7438:** 软文列表搜索 ([ce6501d](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/ce6501d74a5dbfde84c435b87b48b557a5e44382))
* eCX-7411:弹框空白 ([ebe1a3f](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/ebe1a3f29f4d8bbaf100cbdeb04a0bfbcfb3e9df))
* eCX-7414:添加用户名 ([01a6230](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/01a6230dedead0abd12e36979b0c79b50d126180))
* language ([456648a](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/456648a7a758fcc4fb80ea3dff254a2e507de883))
* loading ([3ef6cbe](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/3ef6cbe769205c7ce67cfde54bc52a8373dd096a))
* **m:** 修复页面含有功能按钮权限时，路由注册bug ([9070d4f](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/9070d4f5f946ed9664ad84505e91030f77278467))
* **merge:** merge ([293fc6c](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/293fc6cde608a3ee6bd6689abf664a21daf1132c))
* ui调整 ([12a4c20](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/12a4c2075dd1a576af887576f3fa4b21c69753a0))
* **update package-lock.json:** update package-lock.json ([5185753](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/5185753efa370fd323c4dfce2bc87967379d70c2))
* **update package:** jugglingdb-nano ([2430f9b](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/2430f9b877df58deff04e2f0722292127b8f7041))
* **update package:** update package ([0d7f77b](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/0d7f77b3845c18a9c4e7aeeda56c2f7637bf977f))
* **update:** dockerfile ([2419277](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/2419277abc67a27bd009e4f242b8723b09284926))
* updatelang ([7e72648](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/7e7264850e984049afedbd9f25979ca29ed3401d))
* **update:** package-lock.json ([d02b6e3](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/d02b6e3ab7f75e3f0b32a63aad2517fbb49fc57c))
* **update package:** update package ([0d7f77b](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/0d7f77b3845c18a9c4e7aeeda56c2f7637bf977f))
* updatelang ([7e72648](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/7e7264850e984049afedbd9f25979ca29ed3401d))
* **web端模板装修添加多语言标识:** web端模板装修添加多语言标识 ([f6c458f](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/f6c458f83d887815f66b02469aaa05ca3009ed00))

## [3.22.0](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v3.21.1...v3.22.0) (2025-07-11)


### Bug Fixes

* 处理店铺端路由 ([96ec94c](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/96ec94c5febcc8e8d1ffeffea69b9c5c41981bf5))
* 登录优化 ([e2c0802](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/e2c08025db65d65cb367ac8625e18d51d243a4a8))
* 店铺端路由整理 ([bee95c0](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/bee95c03abe7ea3aa172b6eeef2ab7fe8686fc90))
* 更改title ([8f99505](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/8f995058f9a1abec3800a65c3b3b718090b286c6))
* 路由调整 ([692cd32](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/692cd3290d60e09c84ed91ae15168569d2eff25f))
* 商户端路由更新 ([22d0eb8](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/22d0eb849d7618552a9f5fd0b5672dd654da23e6))
* 数云合并 ([0b618a5](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/0b618a5a0cd7bcc489f792f5862f3dd735e000e2))
* 修改登录退出 ([1b61077](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/1b610778431625d1064caf77c9da34b2241334ba))
* 修改微应用入口 ([e6ac1dc](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/e6ac1dcfd0baa7e20aa09a54b1a2edb835b7e0e3))
* 页面优化 ([36aef91](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/36aef91e5e22c9371352edb6579c72d2decda095))
* 优化 ([96115fb](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/96115fb93bac22812636a665d08b18e64ac8f5df))
* 优化菜单 ([d61ef5a](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/d61ef5ad58669c0246e76c11edbb6ce473621142))
* 优化菜单 ([74f08e2](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/74f08e2f361b6dc1b92af8349fe51900f01214f2))
* 优化菜单路由 ([60aba47](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/60aba47bc5ce9e6b6a1eb3208e2eb1c66456490b))
* 优化路由 ([36be425](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/36be425294e50a0cbb95d27c0bedcf127ca3efe5))
* 优化路由 ([78db90d](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/78db90d12d58ba1bfabcf562779fc4710771d790))
* bbc优化 ([25c6719](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/25c6719b16151f0a61ed34ffd798bdcd3dd50cdc))
* bug ([57acad0](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/57acad09cc65f1ce3995f4abd81b7f96b8357e4c))
* bug ([bbf67d9](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/bbf67d9201252aae72bd8e5f205c0a2d7e6d9e9f))
* bug修复 ([b482660](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/b4826601230e455ca3abae35c6fcaa269b04bcac))
* bug修复 ([5348ab2](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/5348ab20711a56eab0d01d652d6ce1534b9622b6))
* bug修复 ([3b00148](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/3b00148c87ebcc96812c0609021f1f4b91ebe9bf))
* bug修复 ([adc70e4](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/adc70e47324d200dd275784d5cf21ee1987a4c56))
* icon ([090e4e5](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/090e4e579d92110531524d05d0d15b1275666369))
* menu优化 ([0abb357](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/0abb35785392b84a2c69739ed012bf61c8b7dbde))
* menu优化 ([6b122f4](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/6b122f4debfaa3ffad3b5f7f5b838496064e6e8a))
* merge ([c89d58d](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/c89d58d0ded6a040cb959eda9eed6a2a87093d0f))
* merge ([32906a6](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/32906a62141d42141a8c1c8b458846a4c924a893))
* router update ([c960f28](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/c960f287505f40b53473149385da2a2a1586de84))
* sp-form-plus优化升级 ([f66804f](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/f66804fb353dacc23367872b2ca72fefb93d49e4))

## [3.21.0](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v3.20.7...v3.21.0) (2025-05-29)


### Bug Fixes

* 更改title ([5cd66c0](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/5cd66c04461a6ee86e0275fe894333acff44e902))
* 修改打包配置 ([15c1845](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/15c18457ad7f3225acb0345eeab4b2a50e3d511d))
* 修改软文中提交参数 ([01815c4](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/01815c414ddb25ffdb0dfb6cfda14a98924748a2))
* 修改图片组件 ([7a4d084](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/7a4d084e9458ef0a52d8f1c7bcf655945b826848))
* 优化软文列表 ([d737eee](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/d737eee42b5490a610bcb2891e24305a256758b3))
* 优化软文AI ([a586ced](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/a586ced2b62b48b974b3802ed1de91fbf7230225))

### [3.20.7](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v3.20.6...v3.20.7) (2025-05-22)

### [3.20.6](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v3.20.5...v3.20.6) (2025-05-21)

### [3.20.5](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v3.20.4...v3.20.5) (2025-05-21)

### [3.20.4](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v3.20.3...v3.20.4) (2025-05-21)

### [3.20.3](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v3.20.0...v3.20.3) (2025-05-16)


### Bug Fixes

* 【ECX-6638】 添加白名单问题 ([cb2d0b4](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/cb2d0b4fe87d70d1759fd9f69e188acdcbd103bf))
* bug修复 ([6933796](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/6933796a83b42bbfa0d21bb56a69bc5b3609891c))

### [3.20.2](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v3.20.1...v3.20.2) (2025-05-08)


### Bug Fixes

* 【ECX-6638】 添加白名单问题 ([cb2d0b4](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/cb2d0b4fe87d70d1759fd9f69e188acdcbd103bf))

### [3.20.1](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v3.20.0...v3.20.1) (2025-05-06)

## [3.20.0](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v3.19.10...v3.20.0) (2025-04-27)

### [3.19.10](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v3.19.8...v3.19.10) (2025-04-23)

### [3.19.8](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v3.19.7...v3.19.8) (2025-04-23)


### Bug Fixes

* 导出404 ([b936b6c](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/b936b6c7751fb601333cbcbb1f1538705edff347))
* 修复导出路由 ([c39c1b9](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/c39c1b919ccaee85ed7f10e01a9d9dd7a1cb8033))
* 修改官方商城title ([b5da168](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/b5da168eebe9a1e46672d65d1df00146c1d2ae22))

### [3.19.7](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v3.19.6...v3.19.7) (2025-04-15)

### [3.19.6](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v3.19.5...v3.19.6) (2025-04-09)

### [3.19.5](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v3.19.4...v3.19.5) (2025-04-09)


### Bug Fixes

* ugc 编辑路由404 ([786489f](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/786489fb6553c73ea7f491e73e3aa0e9389b0737))

### [3.19.4](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v3.19.3...v3.19.4) (2025-04-08)


### Features

* 店铺白名单页 ([41a56ee](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/41a56ee986480d373c715b3ec16d2fc52d9836e2))
* 店铺导入，白名单导入 ([91d7a3c](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/91d7a3cdab7f2b7c01b1c633c0b908afd926551c))
* 店铺端增加 店铺白名单 路由 ([ea102ac](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/ea102ac6929e0387b2fa53362b3bb66bff8d3ea4))
* 店铺列表修改 ([051ad7c](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/051ad7c09a927945bc043ec149dbed591cf56ff2))
* 店铺选择器，支持多选。增加 店铺号筛选 ([7b9eb74](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/7b9eb74223e20a4fdc1ba94d2294c126e70d3318))


### Bug Fixes

* 阿里云提示文案错别字 ([9429589](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/9429589720ab670bcb2c702e6f7e335cce35ab40))
* 白名单编辑店铺 ([7f3312a](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/7f3312a8164be76451c56d9c1b0026bde0f49286))
* 白名单页店铺查找字段修正 ([1e8b8cd](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/1e8b8cda0bb1d3ff748132dabe262c2e19989e87))
* 店铺白名单开关只有在云店版 平台端有 ([4f844e3](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/4f844e3ed9ea207502fe1429c9e6b4c3c336b21c))
* 店铺端，只展示自己店铺下的白名单 ([ec4c217](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/ec4c2178dc394810e008f444758aa3fd6bfc7981))
* 店铺号不展示 ([953a542](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/953a542e5cfb21e0f38fce2643eb332b8aa6eb5d))
* 翻页后丢失已选店铺 ([d474841](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/d474841c51edfceed6ee7320f6350c2f60735a14))
* 内购订单url ([022c2f0](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/022c2f0f10be9b5bb00479e2e178efdb81b464c1))
* 内购活动订单404 ([aae25e1](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/aae25e17d5f78687a93a725266fbf921a7af489b))
* ECshopX端入驻商户隐藏进店白名单开关 ([e9bef3b](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/e9bef3bd810f4bd26273fda82b282c4881f56f3f))

### [3.14.1](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v3.19.3...v3.14.1) (2025-04-08)


### Features

* 店铺白名单页 ([41a56ee](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/41a56ee986480d373c715b3ec16d2fc52d9836e2))
* 店铺导入，白名单导入 ([91d7a3c](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/91d7a3cdab7f2b7c01b1c633c0b908afd926551c))
* 店铺端增加 店铺白名单 路由 ([ea102ac](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/ea102ac6929e0387b2fa53362b3bb66bff8d3ea4))
* 店铺列表修改 ([051ad7c](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/051ad7c09a927945bc043ec149dbed591cf56ff2))
* 店铺选择器，支持多选。增加 店铺号筛选 ([7b9eb74](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/7b9eb74223e20a4fdc1ba94d2294c126e70d3318))


### Bug Fixes

* 阿里云提示文案错别字 ([9429589](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/9429589720ab670bcb2c702e6f7e335cce35ab40))
* 白名单编辑店铺 ([7f3312a](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/7f3312a8164be76451c56d9c1b0026bde0f49286))
* 白名单页店铺查找字段修正 ([1e8b8cd](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/1e8b8cda0bb1d3ff748132dabe262c2e19989e87))
* 店铺白名单开关只有在云店版 平台端有 ([4f844e3](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/4f844e3ed9ea207502fe1429c9e6b4c3c336b21c))
* 店铺端，只展示自己店铺下的白名单 ([ec4c217](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/ec4c2178dc394810e008f444758aa3fd6bfc7981))
* 店铺号不展示 ([953a542](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/953a542e5cfb21e0f38fce2643eb332b8aa6eb5d))
* 翻页后丢失已选店铺 ([d474841](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/d474841c51edfceed6ee7320f6350c2f60735a14))
* 内购订单url ([022c2f0](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/022c2f0f10be9b5bb00479e2e178efdb81b464c1))
* 内购活动订单404 ([aae25e1](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/aae25e17d5f78687a93a725266fbf921a7af489b))
* ECshopX端入驻商户隐藏进店白名单开关 ([e9bef3b](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/e9bef3bd810f4bd26273fda82b282c4881f56f3f))

### [3.14.1](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v3.19.3...v3.14.1) (2025-04-08)


### Features

* 店铺白名单页 ([41a56ee](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/41a56ee986480d373c715b3ec16d2fc52d9836e2))
* 店铺导入，白名单导入 ([91d7a3c](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/91d7a3cdab7f2b7c01b1c633c0b908afd926551c))
* 店铺端增加 店铺白名单 路由 ([ea102ac](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/ea102ac6929e0387b2fa53362b3bb66bff8d3ea4))
* 店铺列表修改 ([051ad7c](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/051ad7c09a927945bc043ec149dbed591cf56ff2))
* 店铺选择器，支持多选。增加 店铺号筛选 ([7b9eb74](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/7b9eb74223e20a4fdc1ba94d2294c126e70d3318))


### Bug Fixes

* 阿里云提示文案错别字 ([9429589](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/9429589720ab670bcb2c702e6f7e335cce35ab40))
* 白名单编辑店铺 ([7f3312a](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/7f3312a8164be76451c56d9c1b0026bde0f49286))
* 白名单页店铺查找字段修正 ([1e8b8cd](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/1e8b8cda0bb1d3ff748132dabe262c2e19989e87))
* 店铺白名单开关只有在云店版 平台端有 ([4f844e3](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/4f844e3ed9ea207502fe1429c9e6b4c3c336b21c))
* 店铺端，只展示自己店铺下的白名单 ([ec4c217](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/ec4c2178dc394810e008f444758aa3fd6bfc7981))
* 店铺号不展示 ([953a542](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/953a542e5cfb21e0f38fce2643eb332b8aa6eb5d))
* 翻页后丢失已选店铺 ([d474841](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/d474841c51edfceed6ee7320f6350c2f60735a14))
* 内购订单url ([022c2f0](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/022c2f0f10be9b5bb00479e2e178efdb81b464c1))
* 内购活动订单404 ([aae25e1](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/aae25e17d5f78687a93a725266fbf921a7af489b))
* ECshopX端入驻商户隐藏进店白名单开关 ([e9bef3b](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/e9bef3bd810f4bd26273fda82b282c4881f56f3f))

### [3.19.3](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v3.19.2...v3.19.3) (2025-04-01)

### [3.19.2](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v3.19.1...v3.19.2) (2025-04-01)


### Bug Fixes

* 生产环境添加js压缩以及移除console ([6659cab](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/6659cabf197454fa577e2feeb37bd104d346b561))

### [3.19.1](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v3.19.0...v3.19.1) (2025-03-28)


### Bug Fixes

* 内购路由跳转 ([f1aac53](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/f1aac5388047f8eff81d2836f04a620bc67ee88b))

## [3.19.0](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v3.18.9...v3.19.0) (2025-03-27)


### Bug Fixes

* 导出问题修复 ([e484294](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/e484294008118da3f3c1cfa00bae486e03f1c6b9))
* 会员详情path调整 ([5fc223b](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/5fc223b07d6b8d6cf8a571d1abe11786a7fbf774))

### [3.18.9](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v3.18.8...v3.18.9) (2025-03-26)

### [3.18.8](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v3.18.6...v3.18.8) (2025-03-26)

### [3.18.6](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v3.18.5...v3.18.6) (2025-03-26)

### [3.18.5](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v3.18.4...v3.18.5) (2025-03-25)

### [3.18.4](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v3.18.3...v3.18.4) (2025-03-25)


### Bug Fixes

* 修复菜单 ([48d6dcf](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/48d6dcf2bd2021c15ba3d76fa6eb238ee1dc5b6f))

### [3.18.3](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v3.18.2...v3.18.3) (2025-03-24)


### Bug Fixes

* iconfont ([fde835d](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/fde835dad8365a918eea9e4dd91e1f6f8876f9b7))

### [3.18.2](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v3.18.1...v3.18.2) (2025-03-24)


### Bug Fixes

* 固定列 ([70dc25b](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/70dc25bc48d036ad98c243a004638dad65e953c7))

### [3.18.1](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v3.18.0...v3.18.1) (2025-03-24)

## [3.18.0](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v3.17.24...v3.18.0) (2025-03-18)

### [3.17.25](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v3.17.24...v3.17.25) (2025-03-18)

### [3.17.24](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v3.17.23...v3.17.24) (2025-03-18)

### [3.17.22](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v3.17.21...v3.17.22) (2025-03-13)


### Bug Fixes

* 积分商城支付方式初始值 ([33f56f3](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/33f56f3c6311629e0edf164dbba78ce50151bfd2))
* 请求参数 ([d1e57df](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/d1e57df9e948d805f6062dc55e89704ec98d4977))
* 请求参数 ([91671bb](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/91671bb6db99c1dee93513d57a4ed577ccc8ab35))
* saas版本 ([1341e2d](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/1341e2d71ec2221f71e18c72c93494e58ba9e44c))

### [3.17.21](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v3.17.20...v3.17.21) (2025-03-10)

### [3.17.20](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v3.17.19...v3.17.20) (2025-03-10)

### [3.17.19](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v3.17.18...v3.17.19) (2025-03-04)

### [3.17.18](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v3.17.17...v3.17.18) (2025-03-04)

### [3.17.17](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v3.17.16...v3.17.17) (2025-03-03)

### [3.17.15](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v3.17.16...v3.17.15) (2025-03-03)

### [3.17.16](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v3.17.15...v3.17.16) (2025-03-03)


### Bug Fixes

* ECX-5732 ([ffe3835](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/ffe3835bce6546d502abfaa9237e1c85a65cf711))

### [3.17.15](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v3.17.14...v3.17.15) (2025-02-28)


### Bug Fixes

* ECX-6148 ([4fa08fd](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/4fa08fd7c6434e880c8568954921a86db2d00264))

### [3.17.14](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v3.17.13...v3.17.14) (2025-02-28)


### Bug Fixes

* ECX-6146 ([f0edf38](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/f0edf38cfae219e5ce6b11bdbdc27fb474ef9854))
* ECX-6146 ([b737cd7](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/b737cd7a9f6108d4f8a283ca068b75e10cb820b3))

### [3.17.13](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v3.17.12...v3.17.13) (2025-02-28)


### Bug Fixes

* ecx logo 替换 ([f5bec4e](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/f5bec4ed91c9677281676d5290f67e8c199adf4f))

### [3.17.12](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v3.17.0...v3.17.12) (2025-02-28)


### Bug Fixes

* 编辑/新增商品则不应该出现禁用的模版 ([1d15ab0](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/1d15ab0ce3c42d554f3d67bb56514baadaf54208))
* 操作位置放在左侧 ([0685bbb](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/0685bbbe006d9cdad4bad4e5a8e9890788d3be58))
* 店铺数据 ([5ee5e6b](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/5ee5e6b9a0b7c0dc87484ad7b3343435a52185f2))
* 店铺销售状态" ([5ff9bcc](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/5ff9bccfdbd2205cd91f88a7cd79d89ba0285fbf))
* 店铺销售状态" ([5fabb2f](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/5fabb2f161a0dadfec663fb718abf45305142921))
* 固定侧边 状态显示 ([06dae90](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/06dae90079abbf50a334c02b366f1205d2946fca))
* 固定列 ([5bbba31](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/5bbba31d3336e198d23a6cb7e4177d6365c38e36))
* 筛选 ([b669005](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/b6690055a2de779b9c3fb3a4cad8ed50ed693d28))
* 移动端模版放开到20个 ([0573965](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/05739654c44df89db9d9371844ad3b6666690239))
* ecx logo 替换 ([f5bec4e](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/f5bec4ed91c9677281676d5290f67e8c199adf4f))
* ECX-5805 ([14173be](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/14173becfe7632a243f3f8c0931cc2c83e96de2d))
* ECX-5960 ([f3aa36a](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/f3aa36ae2738855d10a3d9cc125bae4559a76a0e))
* ECX-5960 ([6b756b0](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/6b756b0340b732221a329719f5b60d9b86530044))
* ECX-5960 ([df33c33](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/df33c33b53d467315cab6e5a106956ea5e92379b))
* ECX-5960 ([ae25d6b](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/ae25d6bdb3d1be4c2bb54486598a0400bd0020a2))
* ECX-6124 ([782a42e](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/782a42ea6d0c4103e2606aeefa2aa7fc5f76e897))
* ECX-6128 ([123a35e](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/123a35ead528b4d50d6529ec7c718d3c64f75dcf))
* ECX-6132 ([915e6ec](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/915e6ecb6d4ee72927a14f92e8bdd7a31bd83529))
* ECX-6134 ([d7172a7](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/d7172a715fecb861490ce73896170d6cfb52ab8e))

## [3.17.0](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v3.16.1...v3.17.0) (2025-02-14)


### Features

* 商品统计导出参数order_class区分版本 ([6d99735](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/6d997353cbeb853985faab84a716877586362663))

## [3.17.0](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v3.16.1...v3.17.0) (2025-02-14)

### [3.16.1](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v3.16.0...v3.16.1) (2025-01-03)


### Bug Fixes

* 店铺链接区分ecx和云店版本 ([9130a52](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/9130a52aff75ea3f88b98b59817a40ebc33afcc5))
* 图片不显示 ([ecf73e9](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/ecf73e9feca626d24b137b463bed2fc630f8c4e5))

## [3.16.0](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v3.15.8...v3.16.0) (2024-10-28)


### Features

* 添加公安备案 ([b8f9312](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/b8f93125b3469ef9e8c8280de7a9fbea2b09a152))

### [3.15.8](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v3.15.7...v3.15.8) (2024-10-22)


### Bug Fixes

* 开启商家自配送 ([8caf8e2](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/8caf8e2db6e6dc90a981617b4d723291a34b2b8a))

### [3.15.7](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v3.15.6...v3.15.7) (2024-10-21)


### Bug Fixes

* 图片选择器路径优化 ([52af06c](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/52af06cb928949e1a3700b9f222e499c141fd83b))

### [3.15.6](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v3.15.5...v3.15.6) (2024-10-17)

### [3.15.5](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v3.15.4...v3.15.5) (2024-09-29)


### Features

* 配送管理 隐藏 商家自配送 ([a768cc9](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/a768cc9179635515a948b2f26204b5623b67b979))
* 企业二维码下载 ([675dacd](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/675dacd65559320ee7653b505a6fe98e8878962a))
* 搜索分类字段更正 ([5fc9343](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/5fc9343f6b55f0f8bb9afefd7fdf06dae475edf6))
* 新增内购活动商品导入 ([11709ce](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/11709ce247739583c83ec69217fed6ef012b7538))


### Bug Fixes

* 内购活动商品 翻页无效 ([bd51fcd](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/bd51fcdd524025234f6cf658b7acef4a876a2889))
* 删除商品后页面不刷新 ([7a8c7a1](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/7a8c7a1dfd0368dd802a85073e13ea3c0d2eb0f1))
* 外部小程序跳转 ([0356c07](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/0356c0722552c7fe0488f80cb9dcc7995690235f))
* 销售分类筛选结果错误 ([f0b7586](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/f0b75869b9958a572c011e73a63d86443379b5f5))
* 销售分类跳转查看商品传参 ([e0b146c](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/e0b146cf96bd09af973c2dd8f7b90399febfdf5b))
* 营销活动进入内购订单，没有携带内购活动信息 ([c329da2](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/c329da2b4e34432583caabc667c7f13bd0534967))

### [3.15.4](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v3.15.3...v3.15.4) (2024-09-03)


### Bug Fixes

* 订单详情配送字段兼容 ([24068cb](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/24068cbc84ad9b7251a1d94a4b8cef79a860efba))

### [3.15.3](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v3.15.2...v3.15.3) (2024-08-28)


### Bug Fixes

* 更新商品详情，formlist放入computed动态计算导致select错误 ([195140e](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/195140e0c741c82e9d559ed5e79fa17dd016674f))

### [3.15.2](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v3.15.1...v3.15.2) (2024-08-16)


### Features

* 装修模板商品挂件添加直接加购配置 ([7192b97](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/7192b97897f4c2ee80db2b0a4b188e7313767eb5))


### Bug Fixes

* shopadmin 概况路由兼容 ([e577241](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/e57724174600641e6e16fc82839f32c4a35ebae4))
* 腾讯地图API升级改造 ([2750f03](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/2750f03f74759c565a19b689a041bbaffd57d26a))
* 腾讯地图key ([a09c9fe](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/a09c9fe17120e49fbca6f91ba77f58f7595a8139))

### [3.15.1](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v3.15.0...v3.15.1) (2024-07-10)

## [3.15.0](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v3.14.7...v3.15.0) (2024-07-08)


### Features

*  删除团购详情页查看平台全部商品的入口按钮 ([2c25216](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/2c2521630bf654a90169ac4aaa3270a80cbf1218))
* 不要全部取消disable ([e09f216](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/e09f216f4bb31f63de5f0893ab20bbee5842cd53))
* 全部订单样式修改 ([a9247c7](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/a9247c7bac53b5c3237894612677905bf9c39fdd))
* 全部订单样式修改 ([08a94ef](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/08a94ef20fafe6645c20730c7c1b7794b9b8b074))
* 单价取错 ([7683717](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/76837174c75d70a695e9632980fb955bb9f55636))
* 只能关联一个图片类型规格，不允许多个 ([a149afa](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/a149afadfb83da43f07e50f7bab61afa1924c8da))
* 合并 ([933023e](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/933023e9ac3a52fbb22a291c807d361d9629df44))
* 团长 ([59d40fd](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/59d40fd8083f426e1dfbee960a0e3aa91a064587))
* 团长设置 ([e7f72b2](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/e7f72b248e3c87bece40e358b030d4244cc47db6))
* 操作浮动 ([167272d](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/167272d02bfcbf15ff7c85565ffb53eedc7419f8))
* 腾讯云上传 ([44f127c](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/44f127c3cbee3946a8613ee127f5d94d7ff84645))


### Bug Fixes

* bug ([1f830b5](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/1f830b53e14de616071ebf7935f74e04faff4286))
* **bugs:** 修复昵称筛选内容，修复表单重置问题 ([49a111f](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/49a111f62a5f45df30ae41fd0bdc4c3f2e971254))
* fixed ([d4aee3c](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/d4aee3c05e683a1b89d6553567ede353caabbdd9))
* 上传url ([fd03992](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/fd03992acb996c841a64bc9a93cde9a74e6d680e))
* 兼容处理商品列表接口tagList ([b248532](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/b248532afb8dcad106ff45c1b54941bf6a40c2bb))
* 内购 ([5c76491](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/5c76491b38931521bbe8c8086a9e3f53b16cf718))
* 内购 ([254182f](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/254182fa822c7d8da7ce8f7c2c7f1411525b7ff8))
* 内购 ([7e30a03](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/7e30a03fd22ea93f65cbfea9e81e645b69ee8a4d))
* 内购bug修复 ([d1c3f3f](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/d1c3f3fb2742a5076e805b1b550d6353a20c908e))
* 内购优化 ([6623581](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/66235816bbdba884a6cd1f86be00c36d17657224))
* 内购活动button ([047e19f](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/047e19feea0e1c92eeeba1e0451b7a6103a67162))
* 内购营销 ([defc3fb](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/defc3fb59e9d6eb31262637cecb163aac5c1d01a))
* 内购订单 ([2cc3124](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/2cc3124c0a7fd1966cb66d750dac6dc7b8b90d8f))
* 处理shopadmin端概况路由 ([c19a06e](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/c19a06e43680bc85f85f7bccfe3c0772030cc412))
* 总部店铺编辑添加楼号、街道开关 ([73fcc79](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/73fcc79551ec42b0416d813fc90ec915074709d5))
* 模板设置 ([81b7dca](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/81b7dcab4202b93adce50c3e090522dd2449b60d))
* 添加RSA秘钥生成 ([fea57f2](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/fea57f2af21b125b9548060ed14aa023f9c83dc3))
* 统计优化 ([d5815e5](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/d5815e5fe5c68ac636f8d5c6b67031d997487886))
* 账号退出 ([b1ee086](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/b1ee086072aca8e987c6113092c172efba5a41ff))

### [3.14.7](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v3.14.6...v3.14.7) (2024-05-14)


### Bug Fixes

* 赠品新增缺少filter_full参数 ([13e0e27](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/13e0e27cf0687091b9c32ceacdd51477ddababc2))

### [3.14.6](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v3.14.5...v3.14.6) (2024-05-13)


### Bug Fixes

* ECX-5457 ([abff363](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/abff363dcc447167baeaaaf07c639858cffdfbe8))

### [3.14.5](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v3.14.4...v3.14.5) (2024-05-06)


### Bug Fixes

* 退款金额字符串问题 ([b1940c8](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/b1940c8f78c41d64a1f870ef54ede9f40417d582))

### [3.14.4](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v3.14.3...v3.14.4) (2024-04-12)


### Features

* 增加登录页 背景图配置 ([a0e3d77](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/a0e3d771cb431d462c22a952325850ec702385ed))

### [3.13.4](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v3.14.3...v3.13.4) (2024-04-12)


### Features

* 增加登录页 背景图配置 ([a0e3d77](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/a0e3d771cb431d462c22a952325850ec702385ed))

### [3.14.3](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v3.14.2...v3.14.3) (2024-04-08)

### [3.14.1](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v3.14.0...v3.14.1) (2024-03-20)


### Features

* adapay配置 ([b4b6694](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/b4b669472fa8d7cd288563d23f43d203296cc322))

## [3.14.0](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v3.13.19...v3.14.0) (2024-03-11)


### Bug Fixes

* 分账详情404 ([186c671](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/186c671c3380fa0c5d5a61c211b0044536a8325a))

### [3.13.19](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v3.13.18...v3.13.19) (2024-02-20)

### [3.13.18](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v3.13.17...v3.13.18) (2024-01-11)


### Bug Fixes

* 权限审批添加详情 ([52f6dbf](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/52f6dbf8f0006439fe39ae6d77f7587dc60fd200))

### [3.13.17](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v3.13.16...v3.13.17) (2024-01-10)


### Bug Fixes

* 优化会员详情、添加储值配置 ([db90a68](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/db90a68c2aee219c881fc18461695c246cd6ff4c))

### [3.13.16](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v3.13.15...v3.13.16) (2024-01-08)

### [3.13.15](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v3.13.14...v3.13.15) (2023-12-25)

### [3.13.14](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v3.13.13...v3.13.14) (2023-12-19)


### Bug Fixes

* 积分商城 ([517fa79](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/517fa79e91b0d123e09c973ed86c5e2227600882))
* 腾讯mapkey移入.env变量 ([2dc461b](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/2dc461bef800e3f1d4374fe29c0ebfdc71f992d5))

### [3.13.13](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v3.13.10...v3.13.13) (2023-12-11)


### Features

* 添加token失效 ([46b1818](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/46b1818d5d4e6ad88bc3e4fd3dce7da9bb52bff1))


### Bug Fixes

* exit ([d3f5349](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/d3f534950fc7baf38ab1a35c3fd11f341383645b))
* 修改视频挂件视频比例 ([586f9fd](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/586f9fdacab0a0011732c862d80e57bebc6dc731))
* 修改视频挂件视频比例 ([59ee314](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/59ee314476d694e8cf11e7b42216385571f96187))
* 删除package引入 ([3d37357](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/3d37357e4469649ccdc19cc34f2e961191c63815))
* 退出登录 ([74e4142](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/74e41427cbfece650f7ba88c7941764ab2ebea89))

### [3.13.12](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v3.13.11...v3.13.12) (2023-11-28)


### Features

* 添加token失效 ([46b1818](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/46b1818d5d4e6ad88bc3e4fd3dce7da9bb52bff1))


### Bug Fixes

* 删除package引入 ([3d37357](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/3d37357e4469649ccdc19cc34f2e961191c63815))
* 修改视频挂件视频比例 ([586f9fd](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/586f9fdacab0a0011732c862d80e57bebc6dc731))
* 修改视频挂件视频比例 ([59ee314](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/59ee314476d694e8cf11e7b42216385571f96187))

### [3.13.12](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v3.13.11...v3.13.12) (2023-11-28)


### Features

* 添加token失效 ([46b1818](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/46b1818d5d4e6ad88bc3e4fd3dce7da9bb52bff1))


### Bug Fixes

* 修改视频挂件视频比例 ([586f9fd](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/586f9fdacab0a0011732c862d80e57bebc6dc731))
* 修改视频挂件视频比例 ([59ee314](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/59ee314476d694e8cf11e7b42216385571f96187))

### [3.13.12](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v3.13.11...v3.13.12) (2023-11-28)


### Features

* 添加token失效 ([46b1818](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/46b1818d5d4e6ad88bc3e4fd3dce7da9bb52bff1))


### Bug Fixes

* 修改视频挂件视频比例 ([586f9fd](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/586f9fdacab0a0011732c862d80e57bebc6dc731))
* 修改视频挂件视频比例 ([59ee314](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/59ee314476d694e8cf11e7b42216385571f96187))

### [3.13.11](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v3.13.10...v3.13.11) (2023-11-24)

### [3.13.10](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v3.13.9...v3.13.10) (2023-10-30)


### Bug Fixes

* ECX-5037 ([a913c34](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/a913c347fda220a47f01d608750a82481798d9c9))

### [3.13.10](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v3.13.9...v3.13.10) (2023-10-30)

### [3.13.9](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v3.13.8...v3.13.9) (2023-10-26)

### [3.13.8](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v3.13.7...v3.13.8) (2023-10-10)


### Bug Fixes

* ECX-5188，ECX-5102 ([192e46a](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/192e46a5b815ee07df45e9f1d71eab35286fb834))

### [3.13.7](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v3.13.6...v3.13.7) (2023-09-18)

### [3.13.6](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v3.13.5...v3.13.6) (2023-09-11)


### Bug Fixes

* 绑定第三方开发平台添加隐私协议 ([01bf272](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/01bf272fd90b173802503da509aad76bd9ffc564))

### [3.13.5](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v3.13.4...v3.13.5) (2023-09-04)


### Bug Fixes

* 修复商户端导出 ([527d285](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/527d285c64d95e6896448d3656e820e5184e3e09))
* 素材中心支持多图上传 ([e529e3a](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/e529e3af67e12ad3d40d695453699ae465d23b63))

### [3.13.4](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v3.13.3...v3.13.4) (2023-08-23)


### Bug Fixes

* ecx管理分类添加跳转店铺商品 ([e054d91](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/e054d9177b79d2f1f87f576716a72307936d7d1e))
* 修复商品详情自定规格名称 ([d5b742b](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/d5b742bd497836894b13d83435418efaedf76bbe))

### [3.13.3](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v3.13.2...v3.13.3) (2023-07-18)

### [3.13.2](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v3.13.1...v3.13.2) (2023-06-16)


### Features

* 显示 ([96dd3b0](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/96dd3b0b16d20e62ac766aca6d843ab6f1a885f2))

### [3.13.1](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v3.13.0...v3.13.1) (2023-06-01)


### Bug Fixes

* 云店装修路径选择器取消关联店铺 ([e9b1a43](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/e9b1a431e084f9c163eb47eb11e346c718e67bef))

## [3.13.0](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v3.12.1...v3.13.0) (2023-06-01)


### Features

* 从feature/ECX-4011分支 迁移素材管理代码 ([c8b837f](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/c8b837ff603284616cfb0ed95c2f1287f1e0f3e0))
* 修复点击全部活动列表里的预览按钮，弹出页面显示空白 ([a4a6e44](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/a4a6e447dd7e4f469dfcaa3c4b2f3f3e382e5dfc))
* 批量更改销售分类分类展示为数字bug修复 ([d3adab4](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/d3adab44a05efbeea32605ad9f43eb6006b4a906))
* 需要可以修改商家的结算账户信息 ([c9e65cc](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/c9e65cc8fe0ee0ef7b18588c06e09af43ccc72d7))

## [3.12.0](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v3.11.4...v3.12.0) (2023-05-18)


### Features

* **imgnav:** 图片导航内容 ([5913fed](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/5913fed0c70897a9512f98b381fedaa34df38290))
* 修改 ([7433952](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/7433952aff2a05b24c2cde58777d69512069f644))
* 同步 ([7d5412f](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/7d5412fa77dd65c8c83d19eaf585c3a0cc5c52d1))
* 商品tab ([b258cf4](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/b258cf4c220c179e62ed10964256fa5f44ab7ffe))
* 商品tab ([c37b9a2](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/c37b9a2b60793b59800252db99450c84318d374c))
* 商品tab ([d75e07c](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/d75e07c7905c9e2808214948d5d65114a237b764))
* 商品栅格 ([f6cf5d8](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/f6cf5d8cb7c70f61edde6750e9f11b3abb79ebae))
* 商品栅格/选择商品、查看更多代码添加 ([cf922ca](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/cf922ca8711fe981588853821c5554d5f149e59d))
* 商品栅格开发完毕 ([1dc0107](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/1dc0107689d7a7f06e58e0ddb70537f39c2325c8))
* 更改图片名称 ([6af8ce3](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/6af8ce3ec121e867f6871052993a71f55810fbff))
* 添加 文字轮博 ([b54293b](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/b54293b9ab4a27e6645aa10cd741ccf74d337603))
* 添加搜索 ([cf26efc](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/cf26efc64c39488b41484f276bc5fca7d3a6130b))
* 添加编辑 ([e11a7dd](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/e11a7dd7a9ff5f1c1ae9cfc003275701c258ba47))
* 表单勾选 ([56e3510](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/56e35105a20a2bbbac14172efb49b02159f52131))


### Bug Fixes

* bug修复 ([e52d383](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/e52d3831e6040bdb9965297ba0d8ad917c180f44))
* merge ([190506b](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/190506bf48a193d0c300a482c2d4ca2b4a252dc5))
* 优化 ([5d8a45d](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/5d8a45dea3c6380482cdf555e1d2d2f9093269b8))
* 优化 ([ce0d23a](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/ce0d23a4fe3fe61465b9b658b59760c224b9e009))
* 优化path picker ([daf22d2](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/daf22d2c786b518a9fbcd8f6ffb3b13bbacae9cc))
* 优化商品编辑装修 ([bf7233d](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/bf7233db84e7dbc8fa74daf094fc92523c4eb485))
* 优化设计器 ([94f0e22](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/94f0e22b9a0a83d9442b01604d6fdc0f1374f7c3))
* 优化设计器 ([93d4661](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/93d4661c4327993aca05b9e57ca7a75a0156539b))
* 优惠券 ([7e084ea](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/7e084eaba7ee86d1bedb9cf58fd8cce299c66718))
* 商品tabs 图片展位 ([8454481](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/8454481712b3903426143e13e14623927ef19430))
* 商品tabs 显示修改 ([e53e990](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/e53e9902305f3bb95c9180ec80c717b19539bd1e))
* 模板设计器优化 ([fef34da](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/fef34da0fc4b93c205a1d092f5841b4f31c5a65e))
* 添加自定义页面可视化编辑 ([fd30555](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/fd30555941f4940e1e02ac0bbfa2ab6f18c1f8df))
* 热区组件 ([2c1a51b](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/2c1a51b3549769610c76063b84a49ea4e9d720ba))
* 装修修改 ([6ed3d1f](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/6ed3d1fe00a3d5b834a49538eca77ca63e022cfe))
* 设计器优化 ([2e6dd2a](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/2e6dd2a54db78355fe369118ec2669e47f36efd5))
* 轮播挂件 ([d30723f](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/d30723fec9cc804cf1d18ddcb8952ab0c0176b1e))
* 选择器优化 ([7b1f42a](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/7b1f42a5da3139cf38be35c15ce6fdd24918673a))

## [3.11.0](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v3.10.4...v3.11.0) (2023-04-24)


### Bug Fixes

* ECX-4668 ([714be53](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/714be53d861c184438e8dafd296dc7375d0f8c43))
* ECX-4690 ([5f41755](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/5f4175597b4211038b644518894e66746fd51162))
* ECX-4799 ([3741c7f](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/3741c7f553b81f76048dc7c243a12239b4dd38f1))
* 修复分类子节点删除问题 ([95c834a](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/95c834a1ac73202aa079f6ecf5247abb4c0fea8e))
* 分类异步删除 ([7a14459](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/7a14459383ba2421556f2342eb6b882076899181))
* 商品列表产地搜索 ([c63081b](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/c63081befc8d5e9c4c2a682c4c3b72bf3a237b73))
* 商品编辑品牌可搜索、图片选择器可拖动排序 ([0757096](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/0757096d2f76319886c28d7bb83f8e2a7d72dfb8))
* 商品详情组件不显示 ([e4aae75](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/e4aae7558a37da812a3b5f281b5f8282f1da8ef9))
* 销售分类、管理分类优化 ([7634f0b](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/7634f0b4d592255ef9bf8ff385a6a4c63e086877))

### [3.10.1](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v3.10.0...v3.10.1) (2023-03-03)


### Bug Fixes

* 店铺编辑优化 ([0d7428c](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/0d7428c3f105c3002c369eeb6461e23cd0464773))

## [3.10.0](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v3.9.0...v3.10.0) (2023-02-09)


### Features

* 多选、单选添加 ([ef7bea5](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/ef7bea5894e78d0a827a70197c76f486d94b1c65))


### Bug Fixes

* 交易单分页bug ([5307884](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/53078847bb2d6be83cad8465ed5bc6f4c9701a81))
* 优化 ([0b3e7ee](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/0b3e7ee618e60c34f38231d73ef8f5310e5d2f76))
* 商品管理bug ([725e23b](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/725e23b248e6e88b42d5c6abc6c1bef0326158ee))
* 商品管理优化 ([cfc324a](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/cfc324a26f81c67aa4d028a76c4e190705c54164))
* 商品管理图片问题 ([81e53a6](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/81e53a64e7764a0cba80d2dbc74d51c534e6cd08))
* 商品管理改造 ([47c0e14](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/47c0e14fe262ab6b7fe1060ac62faa22e0a70d08))
* 商品编辑优化 ([6f7f1f3](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/6f7f1f3b1a2b7efdf64a98bec0da341bfe6ae739))
* 多选数据传递 ([eac54c2](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/eac54c281fa4a9ce7e9095b9c7944fb02dab6df0))
* 店铺端添加自提 ([5dc8b90](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/5dc8b905748d6d3f65ce3a0c0a0d2e1a89e42ddf))
* 改错参数 ([42b43d9](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/42b43d9812cca76b0bcbf533a614ac8cbd59bd17))
* 添加图片分组 ([096f474](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/096f474349d19a0caa82aa88dc3d7e1eb23b9382))
* 订单数显示错误 ([56b7575](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/56b7575ab8ea0f911f5dfebb826e78b3654fb3fb))

## [3.9.0](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v3.8.0...v3.9.0) (2023-01-05)


### Bug Fixes

* 店铺保存 ([0587521](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/0587521a249de427e2fb0eb3d88e0e2ae77477eb))
* 短信模板优化 ([bc7ee16](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/bc7ee161dc73095ea0269db15fa3546c67c4d20a))
* 素材可复制 ([a61547e](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/a61547e4cbccef49e980d4b675c18f258f3f4684))

## [3.8.0](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v3.7.1...v3.8.0) (2022-12-15)


### Bug Fixes

* oms发货 ([84abe3d](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/84abe3d57a5ca6caaf5a3fe1e267531c58c9783c))
* PC管理后台功能支持的购买端提示 ([bb68228](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/bb682280f5df9d1f25aca47a2d92dcdebcd74ba1))
* 修复支付宝上传头像后，后台不显示问题 ([c315290](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/c31529022bf5664338b8138856ba0b6b0eedd942))
* 单选规格，提交报错 ([48da5b4](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/48da5b48f954f11a5486e840f7113d355d808c90))
* 售后优化 ([55d4884](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/55d48847b7ae8ecce6eb07f0c71b0c3eb76fff49))
* 售后平台审核 ([f6344be](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/f6344be6ed9df1a0187b462b048e13fb5b2c6e59))
* 库存价格修改 ([9289b1e](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/9289b1e1af7fd2a57cdf4ea590be3642f4e01f21))
* 应用中心 ([f215c35](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/f215c3548e757580d1998d5aa507e9784779cd84))
* 应用中心优化 ([f3e7bb6](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/f3e7bb63cd52f1e43abcf77280c870c815477f8c))
* 应用中心图片更改 ([b8855e9](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/b8855e9593cd828e0f09808ef02035ebf312a119))
* 店铺端取消同城配入口 ([9cdd5d7](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/9cdd5d77f5828d16def26837b024c30e338a8cdf))
* 目录优化 ([8392eb0](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/8392eb02489532751fbb6ae6256421337082c655))
* 短信模板搜索清除 ([920a8c4](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/920a8c4e567895f79a9783cf18a1fa67ab427163))
* 积分商品售后退款金额 ([fa05e29](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/fa05e29af31dce28aa411fb1d356d53839077b05))
* 积分商品接口替换 ([f44aa98](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/f44aa98e90cb4adf822fcf4467dce936e6e0808c))
* 经销商端详情报错 ([1fdefcd](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/1fdefcdab676784f6200151020ef2949cc944d4e))
* 绑定OMS，订单不能发货 ([e88d680](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/e88d680f0072ff008c7c0d4f1ad765fec638e1d5))
* 绑定OMS，订单发货提醒 ([8ab76a2](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/8ab76a2935c92cb27760b56cd4eefc855d821807))
* 美洽配置支付宝提示 ([2ec3a0d](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/2ec3a0d04e0c72adbfbcc1fdcbb2f7aa411d3a72))
* 自提点绑定店铺 ([eb25528](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/eb255282564f2e1a4195b06a280f19e7aec275bb))
* 退款金额 ([5427e20](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/5427e202e471f50628c0a29bc29fb03a48732980))

## [3.7.0](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v3.6.1...v3.7.0) (2022-11-24)


### Bug Fixes

* bug ([406056a](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/406056a5294a37324a3536c659f56f8df6ed769f))
* bug ([6ae16fb](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/6ae16fb2f6fbc8c65284b70b6e17a19f6746aa8f))
* bug ([2959180](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/2959180504d3b8aef4d14d2237e07548617bd73a))
* bug修复 ([109a160](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/109a160c7d307e03bb80838196f0e109057db8a6))
* max length ([3f387ca](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/3f387ca2ce68c36a54fece2dc67bd3ec311fab42))
* mieqia ([0d0b587](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/0d0b5879820b043c293bc5ca0f05d60828486215))
* 售后优化 ([7de5fcd](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/7de5fcdc5e6a03f47ea67256cb1647852dbb62fd))
* 地址显示修改 ([f4f2dd8](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/f4f2dd82d32cff3866481b41b34d07f1f000ff46))
* 文案修改 ([d8206af](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/d8206afdaa237068349e2f7a9ecf5542d78abf5a))

## [3.6.0](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v3.5.0...v3.6.0) (2022-10-28)


### Features

* 模板装修添加页面配置 ([737bb40](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/737bb40366dadfce54b3d103090941fe6a719e07))
* 自提地址 ([23208c4](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/23208c4b8647029b2e9f5f4233b411fb1520ff56))


### Bug Fixes

* bug ([9bb9d90](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/9bb9d907ae93bf5c5999a396c353c609c559d033))
* dialog 对齐 ([5036071](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/5036071045277dd23cbedbd870b775daf28d1f25))
* ECX-3493【ecx后台】编辑店铺范围配置，接口报错提示"店铺ID必填" ([fb9da2e](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/fb9da2e18bad062ad8799e79e1fc77c0c13c2f93))
* 云店店铺端不能编辑商品 ([012daf6](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/012daf648503be1415d2349651b1d92be32d8cd2))
* 切换淘宝镜像 ([6decfb2](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/6decfb2faa61c824e4fb93ba6849b6cb492cacf5))
* 售后 ([375bbf1](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/375bbf17fdb64fe63a8be9a468ad4e0e78e83e3f))
* 商品状态 ([b7c07a8](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/b7c07a8315f57790edfeda56a28e27696f99b51d))
* 回退ECX-3493 ([e5a121b](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/e5a121b60779dfc8534653cd52c1075b72bbdb45))
* 审核 ([4233257](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/4233257a6d14d86881df5891b8965bd2873d7652))
* 店铺编辑保存 ([5fa8efa](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/5fa8efac47fabcc4f1c9bd11e940e2d5aef42aaa))
* 恢复店铺端商品编辑保存button ([85b4f52](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/85b4f52af926e89a56f329957f08803f56d5958f))
* 模板装修 ([0ed89c9](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/0ed89c9e10cc557790b5df7f93e545bdbc3afffb))
* 模板装修标题颜色重置 ([dcae7d5](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/dcae7d5047135aa21143e21a4a672a3b34ce6db2))
* 自提时间段修改 ([760caa8](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/760caa820f136e01c5a07592a4cd88a4de55abbd))
* 自提点关联店铺 ([b8d32b1](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/b8d32b1dd34e1488a72f178417fd444bab817df8))
* 订单状态 ([d94facd](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/d94facdde93b077b7f59cd0e4c85491eb71de3fd))
* 退款 ([6cc048e](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/6cc048eb51f592df06c0520bc6f1628736ca7b76))

## [3.5.0](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v3.4.0...v3.5.0) (2022-09-29)


### Features

* 平台版放开兑换券 ([749991d](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/749991da6acf86e7bf2e90ddaf009d0e7bb83772))


### Bug Fixes

* bug ([09f2000](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/09f2000562851468b9365e3278820391aff72c5d))
* finder ([f1423ca](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/f1423cabbb15c4b5563cf63feee52416b4d53364))
* goods_id ([57ca959](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/57ca959943d6e0cb6ed2b48ceaf5675fad612b52))
* router ([5c515b3](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/5c515b31e0da34a83d1d1d2a4a5450ae2b5c3152))
* 上下架 ([27bf5d0](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/27bf5d054a53598f93e3d1f2721c07e79dff41fd))
* 云店店铺商品 ([a0cecf6](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/a0cecf68964496b30622d8634580a74736fa0f93))
* 修复商家商品 ([32126cb](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/32126cbcd443f810fd24c44de71f29396a3371be))
* 可售状态 ([ed924d5](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/ed924d5c1b84ca5b590ba451d06e90394f9eeca4))
* 商品详情 ([12204c1](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/12204c1ce64358f7c4cdec064cf3a613ad16a3dd))
* 商家商品详情 ([0ac497f](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/0ac497fdb8a73c8a6f59cc1b65ee3d4a3cadbdcc))
* 库存 ([44877c3](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/44877c38d930a378518b964483e2b832621cc3f7))
* 店铺商品支持改库存 ([6cce2f7](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/6cce2f73596f11ab5ff30d599e47a330c4e3b961))
* 店铺商品移除 ([ee9d4d9](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/ee9d4d9fcbc243906430fe93d9cf26db403ee568))
* 店铺商品设置sku ([405cdb2](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/405cdb2dd6131e86eb6cba16b301d66ad2005880))
* 店铺商品详情 ([905338f](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/905338f2c6dcb0ec5317c416d4e17f0c94a31bed))
* 更改店铺商品接口 ([1e812f7](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/1e812f7a4442f2987e2edc9ef6e69a1c8d29aeb6))
* 设置库存后自动刷新 ([80180a5](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/80180a572926d39176b0eccfb156f8ea0a7d9708))

## [3.4.0](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v3.3.0...v3.4.0) (2022-09-16)


### Bug Fixes

* bug ([04f78ca](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/04f78ca64dcfeb8784428f3dad435b7935e5f504))
* ECX-3221 ([25b3235](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/25b32353a28b9d3612bd119ce0940e20ef3ea208))
* process ([91b6251](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/91b6251e70c228c289b67603896189a5de22c76a))
* 取消平台端对店铺端订单改价功能 ([1bf88f0](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/1bf88f040cfefa9d5809578f4f241c68c3fe9df2))
* 改价 ([5d355c0](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/5d355c033a0c48782ab5b0d30fb17f6f4172954d))
* 改价bug ([2a7d7ce](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/2a7d7ce2e2bbe5fa743fa266d018039f9554bd08))
* 订单改价 ([14ab3ab](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/14ab3ab194aa9a0d689fd730400834d0ae79da07))
* 订单改价 ([b0c6216](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/b0c6216b38709c95b3b539caa5638f9a4802ddb0))

## [3.3.0](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v3.2.1...v3.3.0) (2022-08-31)

### [3.2.1](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v3.2.0...v3.2.1) (2022-08-25)


### Bug Fixes

* router ([306aa44](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/306aa4400f005c637a6fd33f282cbbf092218519))
* 店铺路由404 ([6010319](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/6010319ef54a0c120cfc3a3b373806420b45042e))

## [3.2.0](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v3.1.0...v3.2.0) (2022-08-04)


### Bug Fixes

* bug修复 ([64faa9c](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/64faa9cd345f6fbff318ec869982c9feb94b75ab))
* ECX-2718 ([5881d21](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/5881d214a3f2b5e45c3a11087af541929ec8592a))
* ECX-2733 ([cabd216](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/cabd216513d7b42b9de94613f545ca01b6b12b79))
* ECX-2785 ([0605559](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/06055596d5f7120f0b2bb3ca830c92df62c32a75))
* merchant端添加微信配置 ([e1c639b](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/e1c639bfad6e25dfe41ff5bd0124c099e85ae1da))
* 优化 ([5ce433c](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/5ce433c360bc17108e61453be796864816024196))
* 兑换券 ([db070f6](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/db070f65a31c98ab5934bf46744f3e2e0210fb5e))
* 店铺审核售后订单 ([1f8b601](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/1f8b6012036783651e2b5a4ae995047e0a5bfe61))
* 积分路由 ([ce2157d](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/ce2157d6395659d2b0e19205f460c858d748075f))
* 路由更改 ([17a2a86](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/17a2a86369c8732c9bf5536846fbf9b4a074f55e))

## [3.1.0](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v3.0.0...v3.1.0) (2022-07-21)


### Features

* 3.1.0 ([9debf7b](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/9debf7bd546f755343551f89ff9c67de2e50fa03))


### Bug Fixes

* bug ([846c358](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/846c3583b5161311799cb888aa3ed133508d0709))
* bug修复 ([a356ec3](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/a356ec3222e8ed5c0c5160bf172007da78774117))
* 会员列表查询 ([1ae0c68](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/1ae0c68dff03d46156a4b332803976c8e3596d9f))
* 会员查询 ([2416efe](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/2416efed81ddd9b24ed78d9589e6b7ad28696de7))
* 内购开启店务 ([6eb5cf3](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/6eb5cf397a42ab65ec3b96f46c621631089cd878))
* 券包 ([e5b8d9d](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/e5b8d9d4254a390b0af7a63ab72540e65df77dca))
* 开启自提订单 ([10ea981](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/10ea981efe45ace77df4081d44354b882302426e))
* 激活 ([1d23ee5](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/1d23ee55e7ef89bf99981a1c4d5e25babb93e0a3))
* 积分 ([166aa69](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/166aa69b2909b41ef9e1f36dabbb4c14478267fd))
* 积分升值UI ([562adb4](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/562adb4f88cc7fcbf90a8160464f0795b0910b67))

## [2.10.0](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v2.9.0...v2.10.0) (2022-06-23)


### Features

* 2.10.0 ([e2eff32](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/e2eff3298f695f67890f91c0a673c8e324fc8f83))


### Bug Fixes

* bug ([3062055](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/30620553412057a67585f521ebeaf5e9213a99fb))
* bug修复 ([8cb138c](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/8cb138c56bacb40910abdd99d357c3e4d347227d))
* bug修复 ([7506852](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/75068529a5f99d8bea04f56c3d0db50dd4116f2d))
* bug修复 ([12d90e9](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/12d90e95fed734232bd228b6ad63097857aba3ea))
* bug修复 ([31c874c](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/31c874c0665b8ea668e4bb3cfbee83de442c1061))
* ECX-2119 ECX-1934 ECX-2243 ([190cd3d](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/190cd3dacd9c56c70cbfebd3f3bb064e0e3ca878))
* ECX-2243 ([febf460](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/febf46021f3e3b5e42cd49d68ac6fd68419b5de5))
* ECX-2302 ([e03e78a](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/e03e78ab5c720da1d6b8984515ff35e8bcd16187))
* ECX-2325、ECX-2326 ([97eadde](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/97eadde318b43a95bc83f9f8975d2954e686c2a1))
* ECX-2429 ([614464a](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/614464adfbe49d144d3f8c13b39289c834643ccd))
* 字段顺序 ([1fcb062](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/1fcb062f331e5b96e3c916560595ce4ddd55f629))
* 店铺营销活动 ([bae6f13](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/bae6f138eafaf12e5265e11fa4b50595d0819e1d))
* 时间格式化 ([4db5b60](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/4db5b609918ece7fdeb50550f62f28dda9d73d7d))
* 明细导出 ([fb3f829](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/fb3f829fbd415c893479836c27450e400b2c25fc))
* 明细导出 ([975a1ef](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/975a1ef34d2641f09f68eae60975a31aa3660588))
* 添加导出 ([44e1c46](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/44e1c465d194c66ef583cb38e8fd51b5c5d1c5bc))
* 结算 ([af9a7dd](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/af9a7ddd022289319c4a50a8af4f9ec06513a922))

## [2.9.0](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v2.8.0...v2.9.0) (2022-06-09)


### Features

* 2.9.0 ([2933bbc](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/2933bbc5b232260a8bdf5754131fcfeebab2fe0b))


### Bug Fixes

* 会员等级添加等级说明 ([761c28b](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/761c28b2e559fe17bdd63b9876dac8ed51e690cb))
* 佣金 ([13b1a4d](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/13b1a4d8c02566d5e0decb75a8937d1a2d3d1269))
* 佣金提现 ([9942564](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/994256462ef5249645ecbdee78bab7924b9f85f9))
* 修改佣金提现状态 ([3a16f7c](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/3a16f7cbf78eafb8a0337f4018f9abb044d2e98f))
* 分销比列 ([459f093](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/459f0933db4be4a4a5997de72ec4aae548928534))
* 店铺端添加路由 ([43a8f4b](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/43a8f4bf70b519688f4978197fd511d505d9c4e0))
* 配置 ([0a63eaa](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/0a63eaa67fd1ebada07858ace173f638caf42677))

## [2.8.0](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v2.7.1...v2.8.0) (2022-05-26)


### Features

* 2.7.1 ([a87c860](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/a87c860e8711a850e05d2150c4f295d794907bac))

### [2.7.1](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v2.7.0...v2.7.1) (2022-05-26)


### Bug Fixes

* 价格设置优化 ([40ebcff](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/40ebcff8ad80fdaf9cf647ee7d43bc3a81946737))
* 团长申请注册 ([4dd356d](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/4dd356d6e567fd7d021da7356ef6fb54c21d03b3))
* 地址详情 ([37d4a13](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/37d4a1354f974d990653d9f32ca098dd367a45f1))
* 添加社区活动配置 ([ad31a82](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/ad31a824aa6849bc36e9c61a68ca5e09170d9417))
* 社区团优化 ([a3768e5](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/a3768e5d2c56833038508f565d8c0d07586096a0))
* 社区团团长注册 ([ccacd25](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/ccacd25ef4cf3a0ed5656f455c1c92d8aded22e9))
* 积分添加富文本 ([c9e0bbd](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/c9e0bbdc502604e4f55513538e3485830a2104b4))
* 通用设置 ([b9cd6e3](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/b9cd6e3f1b702194cd4f03956d70569a853b2bf2))

## [2.7.0](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v2.6.4...v2.7.0) (2022-05-12)


### Features

* 2.7。0 ([aa1f491](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/aa1f4911147419cb2d4aa7cd5cadbf4ba892c581))

### [2.6.4](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v2.6.3...v2.6.4) (2022-05-12)


### Bug Fixes

* remove chief ([d5f8ea0](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/d5f8ea09589d451519e42a21748f98dd45991e0f))
* 修复装修器附近商家挂件 ([11822b5](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/11822b543f05ba3e47114896570d79219be1b61e))
* 修改热区H5链接 ([6aa439d](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/6aa439d9f8b37c728c3aabeb78ca502eff002405))
* 团长disabled ([e63e4b6](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/e63e4b602c2f71e5fc4641d389f4e3d989ad0032))
* 团长导入 ([42fc806](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/42fc806542ec758dcaef9f6e3f059f5e9dcf6741))
* 添加社区活动管理 ([a4daa18](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/a4daa18889f256a892086d46366f7c2902a970d1))
* 热区组件添加H5链接 ([709eb4b](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/709eb4bbfeb47ee044cbb9e0673fbfa7762dffb9))
* 社区活动商品 ([07b8cfd](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/07b8cfd405ec3d432ccfb7c8d64677fe59e2b10a))

### [2.6.3](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v2.6.2...v2.6.3) (2022-05-09)

### [2.6.2](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v2.6.1...v2.6.2) (2022-05-09)

### [2.6.1](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v2.7.0...v2.6.1) (2022-04-21)

## [2.7.0](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v2.6.0...v2.7.0) (2022-04-21)


### Features

* 店铺中心新增街道社区配置 路由配置 ([7380b8d](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/7380b8d975706f31e59ded624ba89b285acdd74c))
* 街道增加省市区 ([9e9ea35](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/9e9ea35ebbebaa062f5e01075bb1b94885d0d4fc))
* 街道社区配置列表增加省市区显示 ([6ae793b](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/6ae793b9e9a24621b0a592cbd8e7728c79b6277c))


### Bug Fixes

* 1、编辑街道不显示店铺名称 ([3901a46](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/3901a46e918663cd78a01eebeec9df6e550ae879))
* 优化 ([3a207ba](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/3a207bae728b9cbee5da98516d08dae591dd93b0))
* 修改订单搜索日期 ([880b80c](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/880b80c631c2a44004f8cf90c541574cd007fb3c))
* 店铺列表 ([969dbc5](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/969dbc5d8f1871e00dc5392e519083aa30cd3130))
* 批量发货 ([5d5f3f1](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/5d5f3f14c7b895c941c5833f76b3816901fd90b9))
* 新增。编辑居委关于地区的bug修复 ([e8f7f02](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/e8f7f026887cdea597ce54865e31584d5aade0cc))
* 时间查询组件样式修改 ([f4f8ec6](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/f4f8ec6ffbaa0de43df30505dfb4a75ba0e05781))
* 社区、订单列表添加搜索条件 ([75cdea3](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/75cdea3aa6f1b6ccc0142b983af01e903710a959))
* 社区街道 ([662ad43](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/662ad433a19cfe6837d9500c8a7e62d0556c91b1))
* 订单批量发货 ([00e801c](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/00e801cd0e0f8b3e924bcb18b278f6b5bcb0d751))

## [2.6.0](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v2.5.0...v2.6.0) (2022-04-09)


### Features

* test ([c3a0948](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/c3a09481c3558114a75f506b34330f4a6a368c5b))

## [2.5.0](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v2.4.6...v2.5.0) (2022-04-09)


### Features

* test ([af19934](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/af1993422d58d0b1e52df3cc313c931e78c3f0bd))

### [2.4.6](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v2.4.4...v2.4.6) (2022-04-09)


### Bug Fixes

* adapay ([24bddf9](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/24bddf952253bc9909528f94e9c7868eb0fa0523))
* merge 商品池 ([321564b](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/321564bfa1cddeb9caf2bce1c1de3b92ecc37372))
* Powered by ShopEx ([930815c](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/930815cb6988dfdaf988c2f7bfdea42642260aee))
* theme ([1f076ab](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/1f076ab297f68aac274735e8911ab10e23e198be))
* 会员中心保存 ([119ea33](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/119ea3322f5226e5158144bd077e097bf9279df6))
* 修改免费版 ([37529b6](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/37529b6bf0e11673b98afcf81ed8204d0f7cfa18))
* 修改版本 ([8e7615c](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/8e7615c19b543d9dc927b8c737910c01fc5eca3f))
* 分账添加导入 ([7bb052c](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/7bb052cd90f6dfee6d54494bb003aae89a50fd18))
* 升级dialog ([d9f30e0](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/d9f30e06e558afb015fe3e4c339d8068cb927b0d))
* 店铺商品 ([f8b974e](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/f8b974e1dee3e0b0826061cdfac7024d6b1858b3))
* 批量发货 ([1bb425d](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/1bb425df415c7098ca1760cea2d7b70cd21a003e))
* 批量导出 ([49f4d33](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/49f4d330fd02b71b6150cdc6f8e111a5fe69ba8a))
* 更新说明 ([63fba57](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/63fba571ef4437b50027646b98173cb4e189e636))
* 注释选品 ([6e37e05](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/6e37e059225b28959ecbae770143fb9efb66ccd6))
* 添加登录类型 ([fcbf036](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/fcbf0361bf905c08b4eed004c842cd868435ec63))
* 登录添加安装协议 ([a7ffd99](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/a7ffd99f5d1bb2fc6bc39d3b4419b2511013fd24))
* 积分规则 ([63f9109](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/63f91095e6a9be7502646b5ab3f24b2611dc3a37))
* 订单详情 ([b6b740c](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/b6b740c64b2ffd8ba367f567de2619c0b2aa11a3))

### [2.4.5](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v2.4.4...v2.4.5) (2022-04-09)


### Bug Fixes

* adapay ([24bddf9](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/24bddf952253bc9909528f94e9c7868eb0fa0523))
* merge 商品池 ([321564b](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/321564bfa1cddeb9caf2bce1c1de3b92ecc37372))
* Powered by ShopEx ([930815c](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/930815cb6988dfdaf988c2f7bfdea42642260aee))
* theme ([1f076ab](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/1f076ab297f68aac274735e8911ab10e23e198be))
* 会员中心保存 ([119ea33](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/119ea3322f5226e5158144bd077e097bf9279df6))
* 修改免费版 ([37529b6](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/37529b6bf0e11673b98afcf81ed8204d0f7cfa18))
* 修改版本 ([8e7615c](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/8e7615c19b543d9dc927b8c737910c01fc5eca3f))
* 分账添加导入 ([7bb052c](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/7bb052cd90f6dfee6d54494bb003aae89a50fd18))
* 升级dialog ([d9f30e0](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/d9f30e06e558afb015fe3e4c339d8068cb927b0d))
* 店铺商品 ([f8b974e](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/f8b974e1dee3e0b0826061cdfac7024d6b1858b3))
* 批量发货 ([1bb425d](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/1bb425df415c7098ca1760cea2d7b70cd21a003e))
* 批量导出 ([49f4d33](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/49f4d330fd02b71b6150cdc6f8e111a5fe69ba8a))
* 更新说明 ([63fba57](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/63fba571ef4437b50027646b98173cb4e189e636))
* 注释选品 ([6e37e05](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/6e37e059225b28959ecbae770143fb9efb66ccd6))
* 添加登录类型 ([fcbf036](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/fcbf0361bf905c08b4eed004c842cd868435ec63))
* 登录添加安装协议 ([a7ffd99](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/a7ffd99f5d1bb2fc6bc39d3b4419b2511013fd24))
* 积分规则 ([63f9109](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/63f91095e6a9be7502646b5ab3f24b2611dc3a37))
* 订单详情 ([b6b740c](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/b6b740c64b2ffd8ba367f567de2619c0b2aa11a3))

### [2.4.4](https://git.ishopex.cn/ecshopx/ecshopx-admin/compare/v2.4.3...v2.4.4) (2022-03-10)


### Bug Fixes

* sp-picker ([b1ae6a0](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/b1ae6a003c0915b19ffd736efbff3738115175b3))
* 修改登录样式 ([f49839b](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/f49839bef509e0cc49e42ead54aba4cafabd2ac4))
* 无法添加店铺 ([7735ab5](https://git.ishopex.cn/ecshopx/ecshopx-admin/commit/7735ab504dea14d39cf1b43aba14a121488d1f1a))

### [2.3.4](https://git.ishopex.cn/onex/espier-shop/compare/v2.3.3...v2.3.4) (2022-02-11)

## [2.4.0](https://git.ishopex.cn/onex/espier-shop/compare/v2.4.1...v2.4.0) (2022-02-18)


### Features

* 2.4.1 ([c0af35c](https://git.ishopex.cn/onex/espier-shop/commit/c0af35ca388b4b3ae1bcea46767b9ed0ba8e0feb))

### [2.3.4](https://git.ishopex.cn/onex/espier-shop/compare/v2.3.3...v2.3.4) (2022-02-11)

### [2.3.4](https://git.ishopex.cn/onex/espier-shop/compare/v2.4.1...v2.3.4) (2022-02-18)

### [2.3.4](https://git.ishopex.cn/onex/espier-shop/compare/v2.3.3...v2.3.4) (2022-02-11)

### [2.3.3](https://git.ishopex.cn/onex/espier-shop/compare/v2.3.2...v2.3.3) (2022-02-11)

### [2.3.1](https://git.ishopex.cn/onex/espier-shop/compare/v2.3.0...v2.3.1) (2022-01-20)

## [2.3.0](https://git.ishopex.cn/onex/espier-shop/compare/v2.2.1...v2.3.0) (2022-01-13)


### Features

* relase ([1298124](https://git.ishopex.cn/onex/espier-shop/commit/12981242711dd0880a1bb2f18f27eb63029c2ef0))

## [2.2.0](https://git.ishopex.cn/onex/espier-shop/compare/v2.1.3...v2.2.0) (2022-01-06)


### Features

* 升级 ([692191f](https://git.ishopex.cn/onex/espier-shop/commit/692191f10d2c207da5f62fec028584aeaf3d6192))


### Bug Fixes

* 修复新增商品价格问题 ([cc16523](https://git.ishopex.cn/onex/espier-shop/commit/cc165237515e5c54c8b14d69a00643f0437549e6))
* 修改切换规格重复生成 ([da06d74](https://git.ishopex.cn/onex/espier-shop/commit/da06d7478098c1028203df8f2c005ff6d5a71a12))

### [2.1.3](https://git.ishopex.cn/onex/espier-shop/compare/v2.1.2...v2.1.3) (2021-12-30)


### Bug Fixes

* 修复商品列表刷新问题 ([b299ca4](https://git.ishopex.cn/onex/espier-shop/commit/b299ca4998bfef9bfd6035a2d83e80edfdb3ac90))
* 修复商品规格 ([f7f05ed](https://git.ishopex.cn/onex/espier-shop/commit/f7f05ed3742fb40f3a1050ecf203df382e808f5e))

### [2.1.1](https://git.ishopex.cn/onex/espier-shop/compare/v2.1.0...v2.1.1) (2021-12-16)

## [2.1.0](https://git.ishopex.cn/onex/espier-shop/compare/v2.0.5...v2.1.0) (2021-12-16)


### Features

* 附近商家 ([1c4b90c](https://git.ishopex.cn/onex/espier-shop/commit/1c4b90c632f23a55a65ef24e771539e2733b8540))

### [2.0.5](https://git.ishopex.cn/onex/espier-shop/compare/v2.0.2...v2.0.5) (2021-12-16)


### Bug Fixes

* 兑换券创建失败 ([ad7782f](https://git.ishopex.cn/onex/espier-shop/commit/ad7782f850fcef2108107bb01c1286d9d0a10e99))

### [2.0.4](https://git.ishopex.cn/onex/espier-shop/compare/v2.0.1...v2.0.4) (2021-12-16)


### Bug Fixes

* 兑换券创建失败 ([ad7782f](https://git.ishopex.cn/onex/espier-shop/commit/ad7782f850fcef2108107bb01c1286d9d0a10e99))

### [2.0.3](https://git.ishopex.cn/onex/espier-shop/compare/v2.0.1...v2.0.3) (2021-12-16)


### Bug Fixes

* 兑换券创建失败 ([ad7782f](https://git.ishopex.cn/onex/espier-shop/commit/ad7782f850fcef2108107bb01c1286d9d0a10e99))

### [2.0.2](https://git.ishopex.cn/onex/espier-shop/compare/v2.0.1...v2.0.2) (2021-12-01)

### [2.0.1](https://git.ishopex.cn/onex/espier-shop/compare/v2.0.0...v2.0.1) (2021-12-01)

## [4.5.0](https://git.ishopex.cn/onex/espier-shop/compare/v4.4.1...v4.5.0) (2021-11-11)


### Features

* finder ([0df5b7c](https://git.ishopex.cn/onex/espier-shop/commit/0df5b7ce884705378136244a8fad8021e4999f9e))

### [4.4.1](https://git.ishopex.cn/onex/espier-shop/compare/v4.4.0...v4.4.1) (2021-11-11)


### Bug Fixes

* 满减管理条件增加限制 ([3c64ecf](https://git.ishopex.cn/onex/espier-shop/commit/3c64ecfcd9b81dd829913abadf8259835d7cec28))

### [4.3.3](https://git.ishopex.cn/onex/espier-shop/compare/v4.3.1...v4.3.3) (2021-11-04)


### Bug Fixes

* 数据脱敏 ([ae0ee62](https://git.ishopex.cn/onex/espier-shop/commit/ae0ee62e4c1a0709c6691fd78984272132edfbf6))
* 隐私文件上传 ([b157b3b](https://git.ishopex.cn/onex/espier-shop/commit/b157b3bcf029e8dcf8b1c5810a879229da3f8960))

### [4.3.2](https://git.ishopex.cn/onex/espier-shop/compare/v4.3.1...v4.3.2) (2021-11-04)


### Bug Fixes

* 数据脱敏 ([ae0ee62](https://git.ishopex.cn/onex/espier-shop/commit/ae0ee62e4c1a0709c6691fd78984272132edfbf6))
* 隐私文件上传 ([b157b3b](https://git.ishopex.cn/onex/espier-shop/commit/b157b3bcf029e8dcf8b1c5810a879229da3f8960))

### [4.3.1](https://git.ishopex.cn/onex/espier-shop/compare/v4.2.9...v4.3.1) (2021-10-28)


### Bug Fixes

* 会员信息添加脱敏字段 ([792ceea](https://git.ishopex.cn/onex/espier-shop/commit/792ceeabadaef39167354053eb7bcddef3501b4d))
* 修复积分商城订单显示 ([b8c0c16](https://git.ishopex.cn/onex/espier-shop/commit/b8c0c163067773a08bb6d93e804ff64359edda33))
* 修改会员信息编辑 ([35b454e](https://git.ishopex.cn/onex/espier-shop/commit/35b454e324be11530b2bca344487e1843ad39cfb))
* 修改会员信息隐私字段 ([d7fd127](https://git.ishopex.cn/onex/espier-shop/commit/d7fd1279a196b99c00496760a8996acbce4abaa3))
* 修改隐私授权添加表单可编辑 ([b2e3c57](https://git.ishopex.cn/onex/espier-shop/commit/b2e3c57d314e9890058fbb24a10e02febca95fae))
* 白名单脱敏字段修改 ([902ab0c](https://git.ishopex.cn/onex/espier-shop/commit/902ab0c8ba23ec32849df02f9d4ddd347d68541e))
* 脱敏二期 ([3ee42d8](https://git.ishopex.cn/onex/espier-shop/commit/3ee42d8778c62425cd0821c688c0bf9aadcc9648))
* 表单元素英文标识更改 ([d32d856](https://git.ishopex.cn/onex/espier-shop/commit/d32d85616500dd771a8401f9429540d8a6aac0dc))
* 表单验证 ([42f3d21](https://git.ishopex.cn/onex/espier-shop/commit/42f3d21b311fa2b46828b2791dd943b30029b0f6))

### [4.2.9](https://git.ishopex.cn/onex/espier-shop/compare/v4.2.8...v4.2.9) (2021-10-22)


### Bug Fixes

* update finder ([ed41482](https://git.ishopex.cn/onex/espier-shop/commit/ed4148263b1a8770f3425a8ddca9bec88d82f14d))

### [4.2.8](https://git.ishopex.cn/onex/espier-shop/compare/v4.2.6...v4.2.8) (2021-10-21)

### [4.1.9](https://git.ishopex.cn/onex/espier-shop/compare/v4.1.8...v4.1.9) (2021-10-18)

### [4.2.7](https://git.ishopex.cn/onex/espier-shop/compare/v4.2.6...v4.2.7) (2021-10-21)

### [4.2.6](https://git.ishopex.cn/onex/espier-shop/compare/v4.2.5...v4.2.6) (2021-10-21)

### [4.2.5](https://git.ishopex.cn/onex/espier-shop/compare/v4.2.4...v4.2.5) (2021-10-21)

### [4.2.4](https://git.ishopex.cn/onex/espier-shop/compare/v4.2.3...v4.2.4) (2021-10-21)

### [4.2.3](https://git.ishopex.cn/onex/espier-shop/compare/v4.2.2...v4.2.3) (2021-10-21)

### [4.2.2](https://git.ishopex.cn/onex/espier-shop/compare/v4.2.1...v4.2.2) (2021-10-21)

### [4.2.1](https://git.ishopex.cn/onex/espier-shop/compare/v4.2.0...v4.2.1) (2021-10-20)

### [4.1.9](https://git.ishopex.cn/onex/espier-shop/compare/v4.1.8...v4.1.9) (2021-10-14)

### [4.1.8](https://git.ishopex.cn/onex/espier-shop/compare/v4.1.7...v4.1.8) (2021-10-14)

### [4.1.7](https://git.ishopex.cn/onex/espier-shop/compare/v4.1.6...v4.1.7) (2021-10-13)

### [4.1.6](https://git.ishopex.cn/onex/espier-shop/compare/v4.1.4...v4.1.6) (2021-09-28)


### Bug Fixes

* 密码充值 ([881dafa](https://git.ishopex.cn/onex/espier-shop/commit/881dafad62d980a1fa9a6be92cb590743d6a53ed))

### [4.1.5](https://git.ishopex.cn/onex/espier-shop/compare/v4.1.2...v4.1.5) (2021-09-28)

### [4.1.4](https://git.ishopex.cn/onex/espier-shop/compare/v4.1.2...v4.1.4) (2021-09-28)

### [4.1.3](https://git.ishopex.cn/onex/espier-shop/compare/v4.1.2...v4.1.3) (2021-09-28)

### [4.1.2](https://git.ishopex.cn/onex/espier-shop/compare/v4.1.1...v4.1.2) (2021-09-23)

### [4.1.1](https://git.ishopex.cn/onex/espier-shop/compare/v4.1.0...v4.1.1) (2021-09-23)

### [4.0.6](https://git.ishopex.cn/onex/espier-shop/compare/v4.0.5...v4.0.6) (2021-09-22)


### Bug Fixes

* shopadmin店铺菜单权限 ([8df2554](https://git.ishopex.cn/onex/espier-shop/commit/8df25546ad45b9e6fc75612561cfa34af5019c1d))
* 经销商路由 ([630f0e2](https://git.ishopex.cn/onex/espier-shop/commit/630f0e2debf97b7707c8ec67b27658a142923607))

### [4.0.5](https://git.ishopex.cn/onex/espier-shop/compare/v4.0.4...v4.0.5) (2021-09-17)

### [4.0.4](https://git.ishopex.cn/onex/espier-shop/compare/v4.0.3...v4.0.4) (2021-09-17)


### Bug Fixes

* 会员中心配置 ([d4d3e89](https://git.ishopex.cn/onex/espier-shop/commit/d4d3e8912f11c7684ca7af4692fa85797602f8bf))
* 发版 ([3f5d9ff](https://git.ishopex.cn/onex/espier-shop/commit/3f5d9ff1e3e116c3e65ebdf0e77afc8847b953e2))
* 开户行信息 ([0cb33af](https://git.ishopex.cn/onex/espier-shop/commit/0cb33aff365168cb0ef288da752568df6c1cf7ea))
* 汇付个人信息 ([3c35460](https://git.ishopex.cn/onex/espier-shop/commit/3c3546058ed293611df4c50ba31e10c5d28bb591))
* 表单bug ([aa5b2a4](https://git.ishopex.cn/onex/espier-shop/commit/aa5b2a471a8f60b7185c7255e9d8a95b8eddbbc5))

### [4.0.3](https://git.ishopex.cn/onex/espier-shop/compare/v4.0.2...v4.0.3) (2021-09-09)


### Bug Fixes

* 兑换券选择商品添加确认提示框 ([53c596b](https://git.ishopex.cn/onex/espier-shop/commit/53c596b096109f48e8dd3783fb9b0707f9cbb405))

### [4.0.2](https://git.ishopex.cn/onex/espier-shop/compare/v4.0.1...v4.0.2) (2021-09-06)


### Bug Fixes

* 修复tab问题 ([4a51909](https://git.ishopex.cn/onex/espier-shop/commit/4a519094665370c897ba881d3682f169c62a8689))

### [4.0.1](https://git.ishopex.cn/onex/espier-shop/compare/v4.0.0...v4.0.1) (2021-09-03)

### [3.7.11](https://git.ishopex.cn/onex/espier-shop/compare/v3.7.10...v3.7.11) (2021-08-25)

### [3.7.10](https://git.ishopex.cn///compare/v3.7.9...v3.7.10) (2021-08-24)

### [3.7.9](https://git.ishopex.cn///compare/v3.7.8...v3.7.9) (2021-08-16)


### Bug Fixes

* 设置-菜单管理404 ([514e53e](https://git.ishopex.cn///commit/514e53e907f06d4a1db16d0ad6ddccce44a84c58))
