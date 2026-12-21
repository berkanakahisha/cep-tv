(function(root){
  'use strict';
  function parseM3U(text){
    if(/^#EXT-X-(TARGETDURATION|STREAM-INF|MEDIA-SEQUENCE):/m.test(text)) throw new Error('Bu dosya bir kanal listesi değil, tek yayına ait HLS manifesti. Sağlayıcının kanal listesi M3U dosyasını seç.');
    const channels=[]; let pending=null, group=''; let skipped=0;
    for(const raw of text.replace(/^\uFEFF/,'').split(/\r?\n/)){
      const line=raw.trim(); if(!line)continue;
      if(line.startsWith('#EXTINF:')){
        let quote=false, comma=-1;
        for(let i=0;i<line.length;i++){if(line[i]==='"')quote=!quote; if(line[i]===','&&!quote){comma=i;break;}}
        const attrs={}; for(const m of line.slice(0,comma<0?line.length:comma).matchAll(/([\w-]+)="([^"]*)"/g))attrs[m[1]]=m[2];
        pending={name:(comma<0?'':line.slice(comma+1).trim())||attrs['tvg-name']||'İsimsiz kanal',group:attrs['group-title']||''}; group='';continue;
      }
      if(line.startsWith('#EXTGRP:')){group=line.slice(8).trim();continue;}
      if(line.startsWith('#'))continue;
      try{const url=new URL(line);if(!['http:','https:'].includes(url.protocol))throw new Error();channels.push({name:pending?.name||'Kanal '+(channels.length+1),group:pending?.group||group||'Diğer',url:url.href});}catch{skipped++;}
      pending=null;group='';
    }
    return {channels,skipped};
  }
  root.parseM3U=parseM3U;
})(typeof module==='object'?module.exports:globalThis);
