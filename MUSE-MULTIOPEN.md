# Muse (muse.ai) PakePlus IPA + 多开后手

- Branch: `muse-ai` (main 分支仍是 ZYMonitor, 互不影响)
- Config: `scripts/ppconfig.json` 的 `ios` 段
  - name=Muse, showName=Muse, version=1.0.0
  - webUrl=https://muse.ai
  - id (bundle id)=com.huiii.muse
- Build: GitHub Actions `build.yml` (workflow_dispatch, ref=muse-ai), macos-15, 未签名 IPA (TrollStore/自签安装), 产物发到 Release tag `Muse`, 文件 `Muse-1.0.0.ipa`

## 多开 (以后要几个号就打几份)
iOS 按 bundle id 隔离沙盒/WKWebView 数据, 所以每个分身必须换 bundle id:
1. 从 `muse-ai` 切新分支, 如 `muse-ai-2`
2. 改 `scripts/ppconfig.json` 的 ios 段: id=com.huiii.muse2, name=Muse2, showName=Muse 2 (name 决定 Release tag 和 IPA 文件名, 必须不同)
3. 可选: 换图标加数字角标区分 (app-icon.png + PakePlus/Assets.xcassets/AppIcon.appiconset/ 全套尺寸)
4. dispatch build.yml (ref=新分支), 下载新 IPA 安装, 与第一份共存, 登录态互不干扰
