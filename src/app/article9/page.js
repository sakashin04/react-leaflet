'use client';

import Layout from '../../components/Layout';
import styles from '../article.module.css';
import { useEffect, useState } from 'react';
import CodeBlock from '../../components/CodeBlock';
import GlassPanel from '../../components/GlassPanel';

export default function Article10() {
  const [toc, setToc] = useState([]);

  useEffect(() => {
    // h2要素を取得して目次配列を作成
    const headings = Array.from(document.querySelectorAll('h2'));
    setToc(headings.map(h => ({ id: h.id, text: h.textContent })));
  }, []);

  // ページトップに戻る関数
  const scrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  // スムーズスクロール関数
  const scrollToSection = (e, id) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <Layout>
      <div className={styles.articleLayout}>
        <main className={styles.articleMain}>
          <article className={styles.article}>
            <header className={styles.articleHeader}>
              <h1 className={styles.title}>
                地図一覧ページの実装解説
              </h1>
              <p className={styles.subtitle}>
                React Leafletアプリケーションの地図一覧ページのコード詳細解説
              </p>
              <div className={styles.meta}>
                <span>7月8日</span>
                <span className={styles.divider}></span>
                <span>新着</span>
                <span className={styles.divider}></span>
                <span>--</span>
                <span className={styles.tag}>react</span>
                <span className={styles.tag}>leaflet</span>
                <span className={styles.tag}>maps</span>
              </div>
            </header>
            <div className={styles.content}>
              <p>
                React Leafletアプリケーションの地図一覧ページの実装について詳しく解説します。
                本記事では、地図情報を配列で管理し、カード形式で表示する実装方法を説明します。
              </p>
              
              <h2 id="overview">概要</h2>
              <p>
                地図一覧ページは、複数の地図デモンストレーションを整理して表示するための重要なナビゲーションページです。
                各地図の詳細情報をカード形式で表示し、ユーザーが目的の地図を見つけやすくしています。
              </p>
              
              <h2 id="file-structure">ファイル構成</h2>
              <p>地図一覧ページは以下のファイルで構成されています：</p>
              <GlassPanel>
                <ul>
                  <li><strong>src/app/maps/page.js</strong> - メインページコンポーネント</li>
                  <li><strong>src/components/MapCard.js</strong> - 地図カードコンポーネント</li>
                  <li><strong>src/app/maps/maps.module.css</strong> - ページスタイル</li>
                  <li><strong>src/components/MapCard.module.css</strong> - カードスタイル</li>
                </ul>
              </GlassPanel>
              
              <h2 id="data-structure">データ構造</h2>
              <p>地図データは以下のような構造で管理されています：</p>
              <CodeBlock>{`const mapsData = [
  {
    id: 'toppage-map',
    title: 'トップページと同じ地図',
    description: 'React Leafletを使用したベーシックな地図表示。陰影起伏図とのブレンド表示に対応。',
    thumbnail: '/api/placeholder/400/300',
    link: '/toppage-map',
    tileFormat: 'ラスタータイル',
    zoomRange: '3-18',
    renderer: 'React Leaflet v4.2.1',
    dataSource: '国土地理院',
  },
  {
    id: 'optimal-vector',
    title: '国土地理院最適化ベクトルタイル',
    description: 'PMTiles形式による高速ベクトルタイル配信システム。MapLibre GL JSを使用。',
    thumbnail: '/api/placeholder/400/300',
    link: '/optimal-vector',
    tileFormat: 'PMTiles (ベクトルタイル)',
    zoomRange: '4-16',
    renderer: 'MapLibre GL JS v2.4.0',
    dataSource: '国土地理院',
  }
];`}</CodeBlock>
              
              <h2 id="main-page">メインページ実装</h2>
              <p>メインページ（page.js）の実装について詳しく見ていきます：</p>
              
              <h3>基本構造</h3>
              <CodeBlock>{`'use client';

import Layout from '../../components/Layout';
import MapCard from '../../components/MapCard';
import styles from './maps.module.css';

export default function MapsList() {
  return (
    <Layout>
      <div className={styles.container}>
        <header className={styles.header}>
          <h1 className={styles.title}>地図一覧</h1>
        </header>
        
        <main className={styles.main}>
          <div className={styles.grid}>
            {mapsData.map((map) => (
              <MapCard 
                key={map.id} 
                map={map} 
              />
            ))}
          </div>
        </main>
      </div>
    </Layout>
  );
}`}</CodeBlock>
              
              <h3>実装のポイント</h3>
              <GlassPanel>
                <ul>
                  <li><strong>'use client'</strong> - Next.jsのクライアントサイドレンダリング指定</li>
                  <li><strong>Layout</strong> - 共通レイアウトコンポーネントの使用</li>
                  <li><strong>map()関数</strong> - 配列データを効率的にレンダリング</li>
                  <li><strong>key属性</strong> - Reactの再レンダリング最適化</li>
                </ul>
              </GlassPanel>
              
              <h2 id="map-card">MapCardコンポーネント</h2>
              <p>MapCardコンポーネントの実装について解説します：</p>
              
              <CodeBlock>{`'use client';

import styles from './MapCard.module.css';
import { useState, useRef, useEffect } from 'react';

export default function MapCard({ map, onOpen }) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const cardRef = useRef(null);

  const handleClick = () => {
    if (map.link) {
      window.location.href = map.link;
    }
  };

  return (
    <div 
      ref={cardRef}
      className={styles.mapCard} 
      onClick={handleClick}
      data-map-id={map.id}
    >
      <div className={styles.cardContent}>
        <div className={styles.imageContainer}>
          {!imageLoaded && <div className={styles.imagePlaceholder} />}
          <img
            src={map.thumbnail}
            alt={map.title}
            className={styles.cardImage}
            onLoad={() => setImageLoaded(true)}
            style={{ opacity: imageLoaded ? 1 : 0 }}
          />
          <div className={styles.overlay}>
            <div className={styles.playButton}>
              <svg width="48" height="48" viewBox="0 0 24 24" fill="currentColor">
                <path d="M9 6v12l9-6z"/>
              </svg>
            </div>
          </div>
        </div>
        <div className={styles.cardInfo}>
          <h3 className={styles.cardTitle}>{map.title}</h3>
          <p className={styles.cardDescription}>{map.description}</p>
        </div>
      </div>
    </div>
  );
}`}</CodeBlock>
              
              <h2 id="key-features">主要な機能</h2>
              
              <h3>1. 画像の遅延読み込み</h3>
              <p>画像の読み込み状態を管理し、ユーザーエクスペリエンスを向上させています：</p>
              <CodeBlock>{`const [imageLoaded, setImageLoaded] = useState(false);

// 画像読み込み完了時の処理
<img
  src={map.thumbnail}
  alt={map.title}
  className={styles.cardImage}
  onLoad={() => setImageLoaded(true)}
  style={{ opacity: imageLoaded ? 1 : 0 }}
/>`}</CodeBlock>
              
              <h3>2. カードクリック処理</h3>
              <p>カードをクリックすると対応する地図ページに遷移します：</p>
              <CodeBlock>{`const handleClick = () => {
  if (map.link) {
    window.location.href = map.link;
  }
};`}</CodeBlock>
              
              <h3>3. プレースホルダー表示</h3>
              <p>画像が読み込まれるまでの間、プレースホルダーを表示します：</p>
              <CodeBlock>{`{!imageLoaded && <div className={styles.imagePlaceholder} />}`}</CodeBlock>
              
              <h2 id="responsive-design">レスポンシブデザイン</h2>
              <p>
                地図一覧ページは、CSS GridとFlexboxを使用してレスポンシブデザインを実現しています。
                デスクトップでは複数列、モバイルでは単列で表示されます。
              </p>
              
              <h2 id="performance">パフォーマンス最適化</h2>
              <GlassPanel>
                <h4>実装されている最適化手法：</h4>
                <ul>
                  <li>画像の遅延読み込みによる初期表示の高速化</li>
                  <li>key属性による効率的な再レンダリング</li>
                  <li>useRef による DOM 参照の最適化</li>
                  <li>条件付きレンダリングによる不要な描画の削減</li>
                </ul>
              </GlassPanel>
              
              <h2 id="extension">拡張性</h2>
              <p>
                このデータ構造とコンポーネント設計により、新しい地図を簡単に追加できます。
                mapsData配列に新しいオブジェクトを追加するだけで、自動的に一覧に表示されます。
              </p>
              
              <h2 id="conclusion">まとめ</h2>
              <p>
                地図一覧ページは、React の基本的なパターンを活用して実装されています。
                配列データの効率的な管理、コンポーネントの再利用性、パフォーマンスの最適化など、
                モダンなReact開発のベストプラクティスが盛り込まれています。
              </p>
              
              <h2 id="reference">参考</h2>
              <p><a href="https://react.dev/learn" target="_blank" rel="noopener noreferrer">React公式ドキュメント</a></p>
              <p><a href="https://nextjs.org/docs" target="_blank" rel="noopener noreferrer">Next.js公式ドキュメント</a></p>
            </div>
          </article>
        </main>
        <aside className={styles.tocSidebar}>
          <div className={styles.tocSidebarInner}>
            <h3 className={styles.tocTitle}>目次</h3>
            <ul className={styles.tocList}>
              {toc.map(item => (
                <li key={item.id}>
                  <a href={`#${item.id}`} onClick={(e) => scrollToSection(e, item.id)}>
                    {item.text}
                  </a>
                </li>
              ))}
              <li><a href="#top" onClick={scrollToTop}>▲ 一番上に戻る</a></li>
            </ul>
          </div>
        </aside>
      </div>
    </Layout>
  );
}