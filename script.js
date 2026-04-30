// 全局变量
let apiKey = '';
let conversationHistory = [];

// 默认 API Key（用于演示，用户也可以输入自己的）
const DEFAULT_API_KEY = 'sk-e0c5a4b1d7414fae9edb01abef238fb6';

// DOM 元素
const apiKeySection = document.getElementById('apiKeySection');
const chatContainer = document.getElementById('chatContainer');
const apiKeyInput = document.getElementById('apiKeyInput');
const saveKeyBtn = document.getElementById('saveKeyBtn');
const messagesDiv = document.getElementById('messages');
const userInput = document.getElementById('userInput');
const sendBtn = document.getElementById('sendBtn');
const clearChatBtn = document.getElementById('clearChatBtn');
const changeKeyBtn = document.getElementById('changeKeyBtn');
const loading = document.getElementById('loading');

// 阿里云百炼 API 配置
const API_BASE_URL = 'https://dashscope.aliyuncs.com/compatible-mode/v1';
const MODEL_NAME = 'qwen-plus';

// 初始化事件监听
saveKeyBtn.addEventListener('click', saveApiKey);
sendBtn.addEventListener('click', sendMessage);
clearChatBtn.addEventListener('click', clearChat);
changeKeyBtn.addEventListener('click', changeApiKey);

// 页面加载时的初始化
window.addEventListener('DOMContentLoaded', () => {
    // 自动使用默认 Key，用户也可以更换
    if (DEFAULT_API_KEY) {
        apiKey = DEFAULT_API_KEY;
        apiKeySection.style.display = 'none';
        chatContainer.style.display = 'flex';
        userInput.focus();
    }
});

// 支持回车发送
userInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        sendMessage();
    }
});

// 保存 API Key
function saveApiKey() {
    const key = apiKeyInput.value.trim();
    
    if (!key) {
        showError('请输入 API Key');
        return;
    }
    
    if (!key.startsWith('sk-')) {
        showError('API Key 格式不正确，应以 sk- 开头');
        return;
    }
    
    apiKey = key;
    apiKeySection.style.display = 'none';
    chatContainer.style.display = 'flex';
    userInput.focus();
}

// 发送消息
async function sendMessage() {
    const message = userInput.value.trim();
    
    if (!message) {
        return;
    }
    
    // 禁用输入
    userInput.disabled = true;
    sendBtn.disabled = true;
    
    // 显示用户消息
    addMessage('user', message);
    userInput.value = '';
    
    // 添加到对话历史
    conversationHistory.push({
        role: 'user',
        content: message
    });
    
    // 显示加载状态
    loading.style.display = 'flex';
    
    try {
        // 调用 API
        const response = await fetch(`${API_BASE_URL}/chat/completions`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${apiKey}`
            },
            body: JSON.stringify({
                model: MODEL_NAME,
                messages: conversationHistory,
                temperature: 0.7,
                max_tokens: 2000
            })
        });
        
        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error?.message || `API 请求失败: ${response.status}`);
        }
        
        const data = await response.json();
        const assistantMessage = data.choices[0].message.content;
        
        // 添加到对话历史
        conversationHistory.push({
            role: 'assistant',
            content: assistantMessage
        });
        
        // 显示 AI 回复
        addMessage('assistant', assistantMessage);
        
    } catch (error) {
        console.error('Error:', error);
        showError(`发送失败: ${error.message}`);
        
        // 移除最后一条用户消息（因为请求失败）
        conversationHistory.pop();
    } finally {
        // 恢复输入
        loading.style.display = 'none';
        userInput.disabled = false;
        sendBtn.disabled = false;
        userInput.focus();
    }
}

// 添加消息到界面
function addMessage(role, content) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message message-${role}`;
    
    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    contentDiv.textContent = content;
    
    messageDiv.appendChild(contentDiv);
    messagesDiv.appendChild(messageDiv);
    
    // 滚动到底部
    messagesDiv.scrollTop = messagesDiv.scrollHeight;
}

// 显示错误
function showError(message) {
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.textContent = message;
    messagesDiv.appendChild(errorDiv);
    
    // 3秒后自动移除
    setTimeout(() => {
        errorDiv.remove();
    }, 3000);
    
    messagesDiv.scrollTop = messagesDiv.scrollHeight;
}

// 清空对话
function clearChat() {
    if (confirm('确定要清空所有对话记录吗？')) {
        conversationHistory = [];
        messagesDiv.innerHTML = '';
        userInput.value = '';
    }
}

// 更换 API Key
function changeApiKey() {
    if (confirm('更换密钥将清空当前对话，确定继续吗？')) {
        apiKey = '';
        conversationHistory = [];
        messagesDiv.innerHTML = '';
        apiKeyInput.value = '';
        chatContainer.style.display = 'none';
        apiKeySection.style.display = 'block';
        apiKeyInput.focus();
    }
}
