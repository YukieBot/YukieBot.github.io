import React, { useState } from 'react';
import styles from './styles.module.css';

/**
 * 显示密码，并提供“点击复制”按钮。
 * 兼容非 HTTPS 环境（navigator.clipboard 不可用时退回 execCommand）。
 */
export default function CopyPassword({ password = '1ud4', label = '复制密码' }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(password);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = password;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch (err) {
      setCopied(false);
    }
  };

  return (
    <span className={styles.wrapper}>
      <code className={styles.password}>{password}</code>
      <button
        type="button"
        className={styles.button}
        onClick={copy}
        aria-live="polite"
      >
        {copied ? '已复制' : label}
      </button>
    </span>
  );
}
