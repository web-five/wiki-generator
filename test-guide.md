# 插件测试指南

## 开发环境测试

### 1. 安装依赖并调试

```bash
# 进入项目目录
cd ~/Desktop/code/vscode-wiki-generator

# 安装开发依赖（可选）
npm init -y
npm install --save-dev @types/vscode @types/node eslint
```

### 2. 在VSCode中调试

1. 用VSCode打开项目文件夹：
   ```bash
   code ~/Desktop/code/vscode-wiki-generator
   ```

2. 按 `F5` 或者在调试面板中点击"运行扩展"

3. 这会打开一个新的VSCode窗口（扩展开发主机）

4. 在新窗口中测试插件功能

### 3. 测试步骤

1. **测试快捷键**：
   - Windows/Linux: `Ctrl+Shift+W`
   - Mac: `Cmd+Shift+W`

2. **测试命令面板**：
   - 按 `Ctrl+Shift+P` (Mac: `Cmd+Shift+P`)
   - 输入 "生成提测Wiki模板"
   - 执行命令

3. **测试配置**：
   - 打开设置 (`Ctrl+,`)
   - 搜索 "wikiGenerator"
   - 修改配置项
   - 重新生成模板查看变化

4. **测试git分支获取**：
   - 确保在git仓库中测试
   - 切换不同分支
   - 生成模板检查分支名是否正确

## 打包和分发

### 1. 安装vsce

```bash
npm install -g vsce
```

### 2. 打包插件

```bash
cd ~/Desktop/code/vscode-wiki-generator
vsce package
```

这会生成一个 `.vsix` 文件。

### 3. 安装打包的插件

方法1：命令行安装
```bash
code --install-extension wiki-generator-1.0.0.vsix
```

方法2：VSCode界面安装
1. 在VSCode中按 `Ctrl+Shift+P`
2. 输入 "Extensions: Install from VSIX"
3. 选择生成的 `.vsix` 文件

## 测试用例

### 测试用例1：基本功能
- **前置条件**：在一个git仓库中打开VSCode
- **操作**：使用快捷键 `Ctrl+Shift+W` 生成模板
- **期望结果**：弹出包含当前分支名的wiki模板

### 测试用例2：配置修改
- **前置条件**：插件已安装
- **操作**：修改配置中的项目名称，重新生成模板
- **期望结果**：模板中显示修改后的项目名称

### 测试用例3：非git仓库
- **前置条件**：在非git仓库的文件夹中
- **操作**：生成wiki模板
- **期望结果**：模板正常生成，分支名显示提示文字

### 测试用例4：模板编辑
- **前置条件**：插件正常工作
- **操作**：生成模板后在弹出框中修改内容
- **期望结果**：修改后的内容被插入到编辑器

## 故障排除

### 常见问题

1. **插件没有激活**
   - 检查 `package.json` 中的 `activationEvents`
   - 确保命令已正确注册

2. **快捷键不生效**
   - 检查是否与其他插件冲突
   - 重启VSCode

3. **无法获取git分支**
   - 确保在git仓库中
   - 检查git命令是否可用

4. **配置不生效**
   - 重启VSCode
   - 检查配置语法是否正确

### 调试技巧

1. **查看控制台输出**：
   - 在扩展开发主机中按 `F12` 打开开发者工具
   - 查看Console面板的错误信息

2. **断点调试**：
   - 在 `extension.js` 中设置断点
   - 按 `F5` 启动调试模式

3. **输出日志**：
   - 使用 `console.log()` 输出调试信息
   - 在开发者工具中查看输出

## 性能测试

测试插件在以下情况下的表现：
- 大型git仓库
- 包含特殊字符的分支名
- 网络断开情况
- 多个工作区同时使用
