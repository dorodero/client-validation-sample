/**
 * フォームバリデーション
 */
(function() {
    
    /**
     * バリデーションルール
     */
    const validationRules = {
        username: [
            {
                check: (value) => !value,
                message: (fieldName) => MessageUtil.format('required', fieldName)
            },
            {
                check: (value) => value.length < 3 || value.length > 20,
                message: (fieldName) => MessageUtil.format('size', fieldName, 20, 3)
            }
        ],
        email: [
            {
                check: (value) => !value,
                message: (fieldName) => MessageUtil.format('required', fieldName)
            },
            {
                check: (value) => !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value),
                message: (fieldName) => MessageUtil.format('email', fieldName)
            }
        ],
        password: [
            {
                check: (value) => !value,
                message: (fieldName) => MessageUtil.format('required', fieldName)
            },
            {
                check: (value) => value.length < 8 || value.length > 100,
                message: (fieldName) => MessageUtil.format('size', fieldName, 100, 8)
            }
        ],
        age: [
            {
                check: (value) => !value,
                message: (fieldName) => MessageUtil.format('required', fieldName)
            },
            {
                check: (value) => parseInt(value) < 18,
                message: (fieldName) => MessageUtil.format('min', fieldName, 18)
            },
            {
                check: (value) => parseInt(value) > 120,
                message: (fieldName) => MessageUtil.format('max', fieldName, 120)
            }
        ],
        phone: [
            {
                check: (value) => !value,
                message: (fieldName) => MessageUtil.format('required', fieldName)
            },
            {
                check: (value) => !/^\d{10,11}$/.test(value),
                message: (fieldName) => MessageUtil.format('pattern', fieldName)
            }
        ],
        address: [
            {
                check: (value) => !value,
                message: (fieldName) => MessageUtil.format('required', fieldName)
            },
            {
                check: (value) => value.length > 200,
                message: (fieldName) => MessageUtil.format('maxsize', fieldName, 200)
            }
        ],
        cardNumber: [
            {
                check: (value) => value && !/^\d{16}$/.test(value),
                message: (fieldName) => MessageUtil.format('digits', fieldName, 16)
            }
        ],
        cvv: [
            {
                check: (value) => value && !/^\d{3}$/.test(value),
                message: (fieldName) => MessageUtil.format('digits', fieldName, 3)
            }
        ]
    };
    
    /**
     * 単一フィールドのバリデーション
     * @param {string} fieldName - フィールド名
     * @returns {string|null} エラーメッセージ（エラーがない場合はnull）
     */
    function validateField(fieldName) {
        const field = document.getElementById(fieldName);
        if (!field) return null;
        
        const value = field.value.trim();
        const rules = validationRules[fieldName];
        
        if (!rules) return null;
        
        const fieldDisplayName = MessageUtil.getFieldName(fieldName);
        
        for (const rule of rules) {
            if (rule.check(value)) {
                return rule.message(fieldDisplayName);
            }
        }
        
        return null;
    }
    
    /**
     * 全フィールドのバリデーション
     * @returns {Object} { isValid: boolean, errors: Array }
     */
    function validateAll() {
        const errors = [];
        const errorMessages = [];
        
        for (const fieldName in validationRules) {
            const errorMessage = validateField(fieldName);
            if (errorMessage) {
                errors.push({ field: fieldName, message: errorMessage });
                errorMessages.push(errorMessage);
                ErrorHandler.showError(fieldName, errorMessage);
            }
        }
        
        return {
            isValid: errors.length === 0,
            errors: errors,
            errorMessages: errorMessages
        };
    }
    
    /**
     * フォーム送信時のバリデーション
     */
    function setupFormValidation() {
        const form = document.getElementById('registerForm');
        if (!form) return;
        
        form.addEventListener('submit', function(e) {
            // すべてのエラーをクリア
            ErrorHandler.clearAllErrors();
            
            // バリデーション実行
            const result = validateAll();
            
            if (!result.isValid) {
                e.preventDefault();
                // エラーサマリーを表示
                ErrorHandler.showErrorSummary(result.errorMessages);
            }
        });
    }
    
    /**
     * リアルタイムバリデーション（入力時にエラーをクリア）
     */
    function setupRealtimeValidation() {
        for (const fieldName in validationRules) {
            const field = document.getElementById(fieldName);
            if (!field) continue;
            
            // フォーカス時のイベント
            field.addEventListener('focus', function() {
                ErrorHandler.clearError(fieldName);
            });
            
            // 入力時のイベント（任意：入力完了後にバリデーション）
            field.addEventListener('blur', function() {
                const errorMessage = validateField(fieldName);
                if (errorMessage) {
                    ErrorHandler.showError(fieldName, errorMessage);
                } else {
                    ErrorHandler.clearError(fieldName);
                }
            });
        }
    }
    
    /**
     * 初期化
     */
    function init() {
        setupFormValidation();
        setupRealtimeValidation();
    }
    
    // DOMContentLoaded時に初期化
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
    
})();