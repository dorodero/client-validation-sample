/**
 * メッセージユーティリティ
 * messages.propertiesから取得したメッセージを管理し、バインド変数を置換する
 */
const MessageUtil = (function() {
    let messages = {};
    let fieldNames = {};
    
    /**
     * 初期化
     * @param {Object} msgData - メッセージデータ
     * @param {Object} fieldData - フィールド名データ
     */
    function init(msgData, fieldData) {
        messages = msgData;
        fieldNames = fieldData;
    }
    
    /**
     * メッセージをフォーマット
     * @param {string} messageKey - メッセージキー
     * @param {...any} args - 置換する引数（{0}, {1}, {2}...に対応）
     * @returns {string} フォーマット済みメッセージ
     */
    function format(messageKey, ...args) {
        const template = messages[messageKey];
        if (!template) {
            console.error('Message not found:', messageKey);
            return '';
        }
        
        return template.replace(/\{(\d+)\}/g, function(match, index) {
            return args[index] !== undefined ? args[index] : match;
        });
    }
    
    /**
     * フィールド名を取得
     * @param {string} fieldKey - フィールドキー
     * @returns {string} フィールド名
     */
    function getFieldName(fieldKey) {
        return fieldNames[fieldKey] || fieldKey;
    }
    
    /**
     * メッセージを直接取得
     * @param {string} messageKey - メッセージキー
     * @returns {string} メッセージ
     */
    function getMessage(messageKey) {
        return messages[messageKey] || '';
    }
    
    return {
        init: init,
        format: format,
        getFieldName: getFieldName,
        getMessage: getMessage
    };
})();