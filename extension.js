const vscode = require('vscode');
const { execSync } = require('child_process');

/**
 * 获取当前git分支名
 * @returns {string} 分支名，如果获取失败返回空字符串
 */
function getCurrentGitBranch() {
    try {
        const workspaceFolders = vscode.workspace.workspaceFolders;
        if (!workspaceFolders || workspaceFolders.length === 0) {
            return '';
        }
        
        const workspaceRoot = workspaceFolders[0].uri.fsPath;
        const branch = execSync('git branch --show-current', {
            cwd: workspaceRoot,
            encoding: 'utf8'
        }).trim();
        
        return branch;
    } catch (error) {
        console.error('获取git分支失败:', error);
        return '';
    }
}

/**
 * 获取最近一次git提交的commit信息
 * @returns {string} commit信息，如果获取失败返回默认文本
 */
function getLatestCommitMessage() {
    try {
        const workspaceFolders = vscode.workspace.workspaceFolders;
        if (!workspaceFolders || workspaceFolders.length === 0) {
            return '请填写本次更新内容';
        }
        
        const workspaceRoot = workspaceFolders[0].uri.fsPath;
        const commitMessage = execSync('git log -1 --pretty=format:"%s"', {
            cwd: workspaceRoot,
            encoding: 'utf8'
        }).trim();
        
        return commitMessage || '请填写本次更新内容';
    } catch (error) {
        console.error('获取git提交信息失败:', error);
        return '请填写本次更新内容';
    }
}

/**
 * 获取当前项目名称
 * @returns {string} 项目名称，优先从package.json获取，其次从文件夹名获取
 */
function getCurrentProjectName() {
    try {
        const workspaceFolders = vscode.workspace.workspaceFolders;
        if (!workspaceFolders || workspaceFolders.length === 0) {
            return '';
        }
        
        const workspaceRoot = workspaceFolders[0].name;

        // 需要把'jbz_admin'替换成 'main_menu'
        // 需要把'jbz_shop'替换成 'mall'
        const projectNameMap = {
            'jbz_admin': 'main_menu',
            'jbz_shop': 'mall'
        };
        let projectName = workspaceRoot;
        
        Object.hasOwn(projectNameMap, workspaceRoot) && (projectName = projectNameMap[workspaceRoot]);
        
        return projectName;
    } catch (error) {
        console.error('获取项目名称失败:', error);
        return '';
    }
}

/**
 * 获取git remote origin URL
 * @returns {string} git远程仓库URL，如果获取失败返回默认URL
 */
function getGitRemoteOriginUrl() {
    try {
        const workspaceFolders = vscode.workspace.workspaceFolders;
        if (!workspaceFolders || workspaceFolders.length === 0) {
            return '';
        }
        
        const workspaceRoot = workspaceFolders[0].uri.fsPath;
        const remoteUrl = execSync('git remote get-url origin', {
            cwd: workspaceRoot,
            encoding: 'utf8'
        }).trim();
        
        return remoteUrl || '';
    } catch (error) {
        console.error('获取git remote origin失败:', error);
        return '';
    }
}

/**
 * 获取git用户名
 * @returns {string} git配置的用户名，如果获取失败返回默认值
 */
function getGitUserName() {
    try {
        const workspaceFolders = vscode.workspace.workspaceFolders;
        if (!workspaceFolders || workspaceFolders.length === 0) {
            return 'five';
        }
        
        const workspaceRoot = workspaceFolders[0].uri.fsPath;
        const userName = execSync('git config user.name', {
            cwd: workspaceRoot,
            encoding: 'utf8'
        }).trim();
        
        return userName || 'five';
    } catch (error) {
        console.error('获取git用户名失败:', error);
        return 'five';
    }
}

/**
 * 获取git文件变更列表
 * @returns {string} 格式化的文件变更列表
 */
function getGitChangedFiles() {
    try {
        const workspaceFolders = vscode.workspace.workspaceFolders;
        if (!workspaceFolders || workspaceFolders.length === 0) {
            return '*!!#ff0000 编写本次提测涉及改动点帮助测试精准测试和评估风险*!!';
        }
        
        const workspaceRoot = workspaceFolders[0].uri.fsPath;
        
        // 获取最近一次提交的文件变更
        const changedFiles = execSync('git diff --name-only HEAD~1 HEAD', {
            cwd: workspaceRoot,
            encoding: 'utf8'
        }).trim();
        
        if (!changedFiles) {
            // 如果没有提交变更，尝试获取暂存区变更
            const stagedFiles = execSync('git diff --name-only --cached', {
                cwd: workspaceRoot,
                encoding: 'utf8'
            }).trim();
            
            if (!stagedFiles) {
                // 如果暂存区也没有变更，获取工作区变更
                const workingFiles = execSync('git status --porcelain', {
                    cwd: workspaceRoot,
                    encoding: 'utf8'
                }).trim();
                
                if (!workingFiles) {
                    return '*!!#ff0000 无文件变更，请检查git状态*!!';
                }
                
                // 解析git status输出
                const files = workingFiles.split('\n')
                    .map(line => line.substring(3)) // 移除状态标识
                    .filter(file => file.trim())
                    .slice(0, 10); // 限制显示文件数量
                
                return files.map(file => `\t- 修改文件：${file}`).join('\n');
            }
            
            const files = stagedFiles.split('\n').filter(file => file.trim()).slice(0, 10);
            return files.map(file => `\t- 修改文件：${file}`).join('\n');
        }
        
        // 格式化最近提交的文件变更
        const files = changedFiles.split('\n').filter(file => file.trim()).slice(0, 10);
        return files.map(file => `\t- 修改文件：${file}`).join('\n');
        
    } catch (error) {
        console.error('获取git文件变更失败:', error);
        return '*!!#ff0000 获取文件变更失败，请手动填写影响范围*!!';
    }
}

/**
 * 获取配置值
 * @param {string} key 配置键名
 * @param {string} defaultValue 默认值
 * @returns {string} 配置值
 */
function getConfig(key, defaultValue = '') {
    const config = vscode.workspace.getConfiguration('wikiGenerator');
    return config.get(key, defaultValue);
}

/**
 * 生成Wiki模板
 * @returns {string} 生成的模板字符串
 */
function generateWikiTemplate() {
    // 优先使用自动获取的值，如果失败则使用配置的默认值
    const autoProjectName = getCurrentProjectName();
    const autoProjectUrl = getGitRemoteOriginUrl();
    const autoGitUserName = getGitUserName();

    const responsiblePerson = getConfig('defaultResponsiblePerson', '吴铝');
    const tester = getConfig('defaultTester', '殷志恺');
    const defaultEnvironment = getConfig('defaultEnvironment', '联团 老生产');
    
    const currentBranch = getCurrentGitBranch();
    const branchName = currentBranch || '请填写分支名';
    
    const latestCommit = getLatestCommitMessage();
    const changedFiles = getGitChangedFiles();
    
    const template = `1、[${autoProjectName}](${autoProjectUrl}) **!!#ff0000 更新服务!!**
- 负责人：${responsiblePerson}
- 开发人员：
\t- 前端：${autoGitUserName}
- 内容：
\t-${latestCommit}
- 代码分支名：${branchName}
- 影响范围：
${changedFiles}
- 测试人员：${tester}
- 环境： ${defaultEnvironment}`;

    return template;
}

/**
 * 显示模板编辑器让用户确认或修改模板
 * @param {string} template 初始模板
 * @returns {Promise<string|undefined>} 用户确认的模板内容
 */
async function showTemplateDialog(template) {
    // 创建一个临时文档来编辑模板
    const document = await vscode.workspace.openTextDocument({
        content: template,
        language: 'markdown'
    });
    
    // 在新的编辑器中显示文档
    const editor = await vscode.window.showTextDocument(document, {
        preview: false,
        viewColumn: vscode.ViewColumn.Beside
    });
    
    // 显示确认对话框
    const choice = await vscode.window.showInformationMessage(
        '请在右侧编辑器中修改模板内容，然后选择操作：',
        '确认并复制',
        '取消'
    );
    
    if (choice === '确认并且复制') {
        const editedContent = editor.document.getText();
        // 关闭临时编辑器
        await vscode.commands.executeCommand('workbench.action.closeActiveEditor');
        return editedContent;
    } else {
        // 关闭临时编辑器
        await vscode.commands.executeCommand('workbench.action.closeActiveEditor');
        return undefined;
    }
}


/**
 * 主命令处理函数
 */
async function generateWiki() {
    try {
        // 生成模板
        const template = generateWikiTemplate();
        
        // 显示确认对话框
        const confirmedTemplate = await showTemplateDialog(template);
        
        if (confirmedTemplate !== undefined) {
            // 复制到剪贴板
            await vscode.env.clipboard.writeText(confirmedTemplate);
            vscode.window.showInformationMessage('Wiki模板已复制到剪贴板！');
        }
    } catch (error) {
        console.error('生成Wiki模板时发生错误:', error);
        vscode.window.showErrorMessage('生成Wiki模板失败: ' + error.message);
    }
}

/**
 * 插件激活时调用
 * @param {vscode.ExtensionContext} context
 */
function activate(context) {
    console.log('提测Wiki生成器插件已激活');
    
    // 注册命令
    const disposable = vscode.commands.registerCommand('wiki-generator.generateWiki', generateWiki);
    
    context.subscriptions.push(disposable);
    
    // 显示激活消息
    vscode.window.showInformationMessage('提测Wiki生成器已就绪！使用 Ctrl+Alt+W (Mac: Cmd+Alt+W) 生成模板');
}

/**
 * 插件停用时调用
 */
function deactivate() {
    console.log('提测Wiki生成器插件已停用');
}

module.exports = {
    activate,
    deactivate
};
