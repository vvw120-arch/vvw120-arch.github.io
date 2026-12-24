/**
 * 站点联系配置 —— 仅需修改此文件即可替换微信入口信息
 *
 * wechatId   填写真实微信号，例如 "maoshan_yuanfu"
 * wechatQr   填写微信二维码图片路径，例如 "assets/images/wechat-qr.jpg"
 *            把二维码图片放到 assets/images/ 目录下即可自动显示
 * wechatName 微信联系人显示名称
 * note       添加好友时的提示语
 * phone      选填，如留空则不显示电话入口
 * showWechatId 是否公开显示微信号文字与复制入口；false 时仅展示二维码
 *
 * 留空时页面会显示「待配置」提示卡片，方便交付前检查。
 */
window.SITE_CONFIG = {
  wechatId: 'vvw121',
  showWechatId: false,
  wechatQr: 'assets/images/wechat-qr.png',
  wechatName: '元符道人 · 郑学进道长',
  note: '添加时请备注「符箓咨询」，便于一对一沟通',
  phone: '',
  inquiryPrefix: '您好，想咨询茅山符箓相关事宜'
};
