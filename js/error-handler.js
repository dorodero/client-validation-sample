/**
 * エラーハンドラー
 * エラー表示位置を制御し、フィールドとラベルを赤くする
 */
const ErrorHandler = (function() {
    
    /**
     * エラー表示設定
     * inline: 項目直下に表示するフィールド
     * sections: セクション下部に表示するフィールド（セクションID: [フィールド名配列]）
     */
    const errorConfig = {
        inline: ['username', 'email', 'password'],
        sections: {
            'detail-section': ['age', 'phone', 'address'],
            'payment-section': ['cardNumber', 'cvv']
        }
    };
    
    /**
     * フィールドにエラークラスを追加
     * @param {string} fieldName - フィールド名
     */
    function addFieldError(fieldName) {
        const field = document.getElementById(fieldName);
        if (field) {
            const container = field.closest('.form-group');
            if (container) {
                container.classList.add('field-error');
            }
        }
    }
    
    /**
     * フィールドのエラークラスを削除
     * @param {string} fieldName - フィールド名
     */
    function removeFieldError(fieldName) {
        const field = document.getElementById(fieldName);
        if (field) {
            const container = field.closest('.form-group');
            if (container) {
                container.classList.remove('field-error');
            }
        }
    }
    
    /**
     * エラーメッセージを表示
     * @param {string} fieldName - フィールド名
     * @param {string} message - エラーメッセージ
     */
    function showError(fieldName, message) {
        addFieldError(fieldName);
        
        // インライン表示の場合
        if (errorConfig.inline.includes(fieldName)) {
            showInlineError(fieldName, message);
        } else {
            // セクション表示の場合
            showSectionError(fieldName, message);
        }
    }
    
    /**
     * インラインエラー表示
     * @param {string} fieldName - フィールド名
     * @param {string} message - エラーメッセージ
     */
    function showInlineError(fieldName, message) {
        const field = document.getElementById(fieldName);
        if (!field) return;
        
        const container = field.closest('.form-group');
        if (!container) return;
        
        // 既存のエラーメッセージを削除
        const existingError = container.querySelector('.error-message');
        if (existingError) {
            existingError.remove();
        }
        
        // 新しいエラーメッセージを追加
        const errorSpan = document.createElement('span');
        errorSpan.className = 'error-message';
        errorSpan.textContent = message;
        container.appendChild(errorSpan);
    }
    
    /**
     * セクションエラー表示
     * @param {string} fieldName - フィールド名
     * @param {string} message - エラーメッセージ
     */
    function showSectionError(fieldName, message) {
        // どのセクションに属するか検索
        let sectionId = null;
        for (const [section, fields] of Object.entries(errorConfig.sections)) {
            if (fields.includes(fieldName)) {
                sectionId = section;
                break;
            }
        }
        
        if (!sectionId) {
            console.warn('Section not found for field:', fieldName);
            return;
        }
        
        const sectionErrorDiv = document.getElementById(sectionId + '-errors');
        if (!sectionErrorDiv) {
            console.warn('Error section not found:', sectionId + '-errors');
            return;
        }
        
        // 既存のエラーメッセージを削除
        const existingError = sectionErrorDiv.querySelector(`[data-field="${fieldName}"]`);
        if (existingError) {
            existingError.remove();
        }
        
        // 新しいエラーメッセージを追加
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.dataset.field = fieldName;
        errorDiv.textContent = message;
        sectionErrorDiv.appendChild(errorDiv);
        
        // セクション自体を表示
        sectionErrorDiv.style.display = 'block';
    }
    
    /**
     * エラーをクリア
     * @param {string} fieldName - フィールド名
     */
    function clearError(fieldName) {
        removeFieldError(fieldName);
        
        // インラインエラーをクリア
        const field = document.getElementById(fieldName);
        if (field) {
            const container = field.closest('.form-group');
            if (container) {
                const errorMsg = container.querySelector('.error-message');
                if (errorMsg) {
                    errorMsg.remove();
                }
            }
        }
        
        // セクションエラーをクリア
        for (const [section, fields] of Object.entries(errorConfig.sections)) {
            if (fields.includes(fieldName)) {
                const sectionErrorDiv = document.getElementById(section + '-errors');
                if (sectionErrorDiv) {
                    const errorMsg = sectionErrorDiv.querySelector(`[data-field="${fieldName}"]`);
                    if (errorMsg) {
                        errorMsg.remove();
                    }
                    // セクション内のエラーがなくなったら非表示
                    if (sectionErrorDiv.children.length === 0) {
                        sectionErrorDiv.style.display = 'none';
                    }
                }
            }
        }
    }
    
    /**
     * すべてのエラーをクリア
     */
    function clearAllErrors() {
        // フィールドエラークラスを削除
        document.querySelectorAll('.field-error').forEach(el => {
            el.classList.remove('field-error');
        });
        
        // エラーメッセージを削除
        document.querySelectorAll('.error-message').forEach(el => {
            el.remove();
        });
        
        // セクションエラーを非表示
        document.querySelectorAll('[id$="-errors"]').forEach(el => {
            el.style.display = 'none';
        });
    }
    
    /**
     * エラーサマリーを表示
     * @param {Array} errors - エラーメッセージの配列
     */
    function showErrorSummary(errors) {
        const summaryDiv = document.getElementById('error-summary');
        if (!summaryDiv) return;
        
        // 既存の内容をクリア
        summaryDiv.innerHTML = '';
        
        if (errors.length === 0) {
            summaryDiv.style.display = 'none';
            return;
        }
        
        // タイトル
        const title = document.createElement('div');
        title.className = 'error-summary-title';
        title.textContent = '入力エラーがあります';
        summaryDiv.appendChild(title);
        
        // エラーリスト
        const ul = document.createElement('ul');
        errors.forEach(error => {
            const li = document.createElement('li');
            li.textContent = error;
            ul.appendChild(li);
        });
        summaryDiv.appendChild(ul);
        
        summaryDiv.style.display = 'block';
        
        // ページトップにスクロール
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    
    return {
        showError: showError,
        clearError: clearError,
        clearAllErrors: clearAllErrors,
        showErrorSummary: showErrorSummary
    };
})();