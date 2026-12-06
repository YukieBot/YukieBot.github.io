import React from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';

import './index.css'

const GROUP_LINKS = [
    { label: '闲聊群', href: 'https://qm.qq.com/q/elitZDq04E' },
    { label: '查分1群', href: 'https://qm.qq.com/q/59IbXb2FPO' },
    { label: '查分2群', href: 'https://qm.qq.com/q/NoBWxg36i6' },
    { label: 'QQ频道', href: 'https://pd.qq.com/s/az6p6nc5i' },
    { label: '户山兔兔の小窝', href: 'https://danieltoyama.fun' },
]

export default function () {
    return (
    
        <Layout description='由Orz查分组共同开发的OrzmicBot，雪绘Bot，qq机器人，'>
            <div id='index-page-container'>
                <div id='index-page-bg'></div>
                <div id='index-page-bg-mask'></div>
                <div id='index-page-main'>
                    <div id='logo'>
                        <span>雪绘Botの使用文档</span>
                    </div>
                    
                    <div id='index-page-description'>
                        开始你的Orz查分之旅吧！
                    </div>
                    <div id='index-page-links'>
                        <Link
                            className="button button--secondary button--lg"
                            to="./docs/intro">
                            开始查阅
                        </Link>
                        {GROUP_LINKS.map((group) => (
                            <a
                                key={group.href}
                                className="button button--secondary button--lg"
                                href={group.href}
                                target="_blank"
                                rel="noreferrer">
                                {group.label}
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </Layout>
    )
}