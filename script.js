// 搜索功能
document.addEventListener('DOMContentLoaded', function() {
    const searchBtn = document.getElementById('searchBtn');
    const searchInput = document.getElementById('searchInput');
    
    if (searchBtn && searchInput) {
        searchBtn.addEventListener('click', performSearch);
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                performSearch();
            }
        });
    }
    
    // 分类筛选功能
    const categoryBtns = document.querySelectorAll('.category-btn');
    if (categoryBtns.length > 0) {
        categoryBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                categoryBtns.forEach(b => b.classList.remove('active'));
                this.classList.add('active');
                
                // 获取当前页面的URL
                const currentPath = window.location.pathname;
                
                // 如果在软件列表页面，执行分类筛选
                if (currentPath.includes('software-list.html') || currentPath.endsWith('index.html')) {
                    filterSoftwareByCategory(this.textContent);
                }
            });
        });
        
        // 默认选中"全部"分类
        const allBtn = document.querySelector('.category-btn');
        if (allBtn) {
            allBtn.classList.add('active');
        }
    }
});

// 根据分类筛选软件
function filterSoftwareByCategory(category) {
    const softwareItems = document.querySelectorAll('.software-item, .software-card');
    
    // 如果分类是"全部"，显示所有软件
    if (category === '全部') {
        softwareItems.forEach(item => {
            item.style.display = 'flex';
        });
        return;
    }
    
    // 根据分类筛选软件
    softwareItems.forEach(item => {
        const softwareCategory = item.querySelector('.category')?.textContent.replace('分类: ', '');
        if (softwareCategory === category) {
            item.style.display = 'flex';
        } else {
            item.style.display = 'none';
        }
    });
}

function performSearch() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    if (searchTerm) {
        searchSoftware(searchTerm);
    }
}

// 搜索软件功能
function searchSoftware(searchTerm) {
    const softwareItems = document.querySelectorAll('.software-item, .software-card');
    
    softwareItems.forEach(item => {
        const title = item.querySelector('h4')?.textContent.toLowerCase() || '';
        const description = item.querySelector('p')?.textContent.toLowerCase() || '';
        const category = item.querySelector('.category')?.textContent.toLowerCase().replace('分类: ', '') || '';
        
        // 检查搜索词是否在标题、描述或分类中
        if (title.includes(searchTerm) || description.includes(searchTerm) || category.includes(searchTerm)) {
            item.style.display = 'flex';
        } else {
            item.style.display = 'none';
        }
    });
}

// 软件下载功能
function downloadSoftware(softwareId, softwareName) {
    console.log(`正在下载软件: ${softwareName} (ID: ${softwareId})`);
    
    // 显示下载提示
    showDownloadDialog(softwareName);
    
    // 模拟下载过程
    setTimeout(() => {
        // 这里可以添加实际的下载逻辑
        initiateDownload(softwareId, softwareName);
    }, 1000);
}

// 显示下载对话框
function showDownloadDialog(softwareName) {
    const dialog = document.createElement('div');
    dialog.className = 'download-dialog';
    dialog.innerHTML = `
        <div class="download-content">
            <h3>准备下载</h3>
            <p>软件名称: ${softwareName}</p>
            <p>点击确认开始下载</p>
            <div class="download-actions">
                <button id="confirmDownload" class="btn">确认下载</button>
                <button id="cancelDownload">取消</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(dialog);
    
    // 绑定事件
    document.getElementById('confirmDownload').addEventListener('click', function() {
        dialog.remove();
    });
    
    document.getElementById('cancelDownload').addEventListener('click', function() {
        dialog.remove();
    });
}

// 初始化下载
function initiateDownload(softwareId, softwareName) {
    // 创建假的下载链接（在实际应用中，这里应该是真实的下载URL）
    const fakeDownloadUrl = `download.php?softwareId=${softwareId}`;
    
    // 创建一个隐藏的链接并点击它
    const link = document.createElement('a');
    link.href = fakeDownloadUrl;
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    // 显示下载进度
    showDownloadProgress(softwareName);
}

// 显示下载进度
function showDownloadProgress(softwareName) {
    const progressContainer = document.createElement('div');
    progressContainer.className = 'download-progress';
    progressContainer.innerHTML = `
        <div class="progress-content">
            <h3>正在下载: ${softwareName}</h3>
            <div class="progress-bar">
                <div class="progress-fill" id="progressFill"></div>
            </div>
            <div class="progress-text" id="progressText">0%</div>
        </div>
    `;
    
    document.body.appendChild(progressContainer);
    
    // 模拟下载进度
    let progress = 0;
    const interval = setInterval(() => {
        progress += Math.random() * 10;
        if (progress >= 100) {
            progress = 100;
            clearInterval(interval);
            
            // 下载完成
            setTimeout(() => {
                progressContainer.remove();
                showDownloadComplete(softwareName);
            }, 500);
        }
        
        document.getElementById('progressFill').style.width = progress + '%';
        document.getElementById('progressText').textContent = Math.round(progress) + '%';
    }, 200);
}

// 显示下载完成提示
function showDownloadComplete(softwareName) {
    const completeDialog = document.createElement('div');
    completeDialog.className = 'download-complete';
    completeDialog.innerHTML = `
        <div class="complete-content">
            <h3>下载完成</h3>
            <p>${softwareName} 已成功下载</p>
            <button id="closeCompleteDialog" class="btn">确定</button>
        </div>
    `;
    
    document.body.appendChild(completeDialog);
    
    document.getElementById('closeCompleteDialog').addEventListener('click', function() {
        completeDialog.remove();
    });
}

// 如果在软件详情页，可以添加下载事件
document.addEventListener('DOMContentLoaded', function() {
    const downloadBtn = document.querySelector('.software-detail-actions .btn');
    if (downloadBtn) {
        downloadBtn.addEventListener('click', function(e) {
            e.preventDefault();
            const softwareId = getParameterByName('id') || 1;
            const softwareName = document.querySelector('.software-detail-info h2')?.textContent || '未知软件';
            downloadSoftware(softwareId, softwareName);
        });
    }
});

// 从URL参数中获取参数值的辅助函数
function getParameterByName(name, url = window.location.href) {
    name = name.replace(/[\[\]]/g, '\\$&');
    const regex = new RegExp('[?&]' + name + '(=([^&#]*)|&|#|$)'),
        results = regex.exec(url);
    if (!results) return null;
    if (!results[2]) return '';
    return decodeURIComponent(results[2].replace(/\+/g, ' '));
}