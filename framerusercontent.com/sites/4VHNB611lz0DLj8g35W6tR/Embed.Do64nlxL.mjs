import{t as e}from"./rolldown-runtime.CWR5Z7Jy.mjs";import{C as t,E as n,F as r,L as i,N as a,c as o,j as s,k as c,o as l}from"./react.BBdI1ZzK.mjs";import{T as u,g as d,r as f,x as ee,z as p}from"./framer.CA8rPCwD.mjs";var m,h,g,_,v=e((()=>{p(),m=`"Inter", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol"`,h={position:`relative`,width:`100%`,height:`100%`,display:`flex`,justifyContent:`center`,alignItems:`center`},g={...h,borderRadius:6,background:`rgba(136, 85, 255, 0.3)`,color:`#85F`,border:`1px dashed #85F`,flexDirection:`column`},_={onClick:{type:f.EventHandler},onMouseEnter:{type:f.EventHandler},onMouseLeave:{type:f.EventHandler}},f.Number,f.Boolean,f.String,f.Enum})),y=e((()=>{p(),t()})),b=e((()=>{t()})),x=e((()=>{p()})),S=e((()=>{p()})),C=e((()=>{t()})),w=e((()=>{p()})),T=e((()=>{r(),t()})),E=e((()=>{t(),S()})),D=e((()=>{t(),p(),S(),b()}));function O(e){let{fontFamily:t=`Inter`,fontSize:n=16,fontWeight:r=400,font:i=!1}=e,a=k[r],o=`"${t} ${a}", "${t}", ${m}`,c=t?{fontSize:n,fontWeight:r,fontFamily:o}:{fontSize:n,fontWeight:r},l=async()=>{await u.loadWebFontsFromSelectors([`CUSTOM;${t}`,`CUSTOM;${t} ${a}`,`GF;${t}-${a.toLowerCase()}`]).catch(e=>console.error(e))};return s(()=>{i&&l()},[i,t,r]),c}var k,A=e((()=>{p(),t(),v(),k={100:`Thin`,200:`Extra-light`,300:`Light`,400:`Regular`,500:`Medium`,600:`Semi-bold`,700:`Bold`,800:`Extra-bold`,900:`Black`}}));function j(){return c(()=>d.current()===d.canvas,[])}var M=e((()=>{t(),p()})),N=e((()=>{t()}));function P(e){let{borderRadius:t,isMixedBorderRadius:n,topLeftRadius:r,topRightRadius:i,bottomRightRadius:a,bottomLeftRadius:o}=e;return c(()=>n?`${r}px ${i}px ${a}px ${o}px`:`${t}px`,[t,n,r,i,a,o])}function F(e){let{padding:t,paddingPerSide:n,paddingTop:r,paddingRight:i,paddingBottom:a,paddingLeft:o}=e;return c(()=>n?`${r}px ${i}px ${a}px ${o}px`:t,[t,n,r,i,a,o])}var I=e((()=>{t(),p(),f.FusedNumber,f.FusedNumber})),L=e((()=>{v(),y(),b(),x(),S(),C(),w(),T(),E(),D(),A(),M(),N(),I()})),R=e((()=>{L()}));function z({type:e,url:t,html:n,zoom:r,radius:i,border:a,style:s={}}){return e===`url`&&t?o(V,{url:t,zoom:r,radius:i,border:a,style:s}):e===`html`&&n?o(U,{html:n,style:s}):o(B,{style:s})}function B({style:e}){return o(`div`,{style:{minHeight:X(e),...g,overflow:`hidden`,...e},children:o(`div`,{style:$,children:`To embed a website or widget, add it to the properties\xA0panel.`})})}function V({url:e,zoom:t,radius:n,border:r,style:i}){let c=!i.height;/[a-z]+:\/\//.test(e)||(e=`https://`+e);let l=j(),[u,d]=a(l?void 0:!1);return s(()=>{if(!l)return;let t=!0;d(void 0);async function n(){let n=await fetch(`https://api.framer.com/functions/check-iframe-url?url=`+encodeURIComponent(e));if(n.status==200){let{isBlocked:e}=await n.json();t&&d(e)}else{let e=await n.text();console.error(e),d(Error(`This site can’t be reached.`))}}return n().catch(e=>{console.error(e),d(e)}),()=>{t=!1}},[e]),l&&c?o(Y,{message:`URL embeds do not support auto height.`,style:i}):e.startsWith(`https://`)?u===void 0?o(J,{}):u instanceof Error?o(Y,{message:u.message,style:i}):u===!0?o(Y,{message:`Can’t embed ${e} due to its content security policy.`,style:i}):o(`iframe`,{src:e,style:{...Z,...i,...r,zoom:t,borderRadius:n,transformOrigin:`top center`},loading:`lazy`,fetchPriority:l?`low`:`auto`,referrerPolicy:`no-referrer`,sandbox:H(l),allowFullScreen:!0,allow:`presentation; fullscreen; accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; clipboard-write`}):o(Y,{message:`Unsupported protocol.`,style:i})}function H(e){let t=[`allow-same-origin`,`allow-scripts`];return e||t.push(`allow-downloads`,`allow-forms`,`allow-modals`,`allow-orientation-lock`,`allow-pointer-lock`,`allow-popups`,`allow-popups-to-escape-sandbox`,`allow-presentation`,`allow-storage-access-by-user-activation`,`allow-top-navigation-by-user-activation`),t.join(` `)}function U({html:e,...t}){if(e.includes(`<\/script>`)){let n=e.includes(`</spline-viewer>`),r=e.includes(`<!-- framer-direct-embed -->`);return o(n||r?G:W,{html:e,...t})}return o(K,{html:e,...t})}function W({html:e,style:t}){let r=n(),[c,l]=a(0);s(()=>{let e=r.current?.contentWindow;function t(t){if(t.source!==e)return;let n=t.data;if(typeof n!=`object`||!n)return;let r=n.embedHeight;typeof r==`number`&&l(r)}return i.addEventListener(`message`,t),e?.postMessage(`getEmbedHeight`,`*`),()=>{i.removeEventListener(`message`,t)}},[]);let u=`
<html>
    <head>
        <style>
            html, body {
                margin: 0;
                padding: 0;
            }

            body {
                display: flex;
                justify-content: center;
                align-items: center;
            }

            :root {
                -webkit-font-smoothing: antialiased;
                -moz-osx-font-smoothing: grayscale;
            }

            * {
                box-sizing: border-box;
                -webkit-font-smoothing: inherit;
            }

            h1, h2, h3, h4, h5, h6, p, figure {
                margin: 0;
            }

            body, input, textarea, select, button {
                font-size: 12px;
                font-family: sans-serif;
            }
        </style>
    </head>
    <body>
        ${e}
        <script type="module">
            let height = 0

            function sendEmbedHeight() {
                window.parent.postMessage({
                    embedHeight: height
                }, "*")
            }

            const observer = new ResizeObserver((entries) => {
                if (entries.length !== 1) return
                const entry = entries[0]
                if (entry.target !== document.body) return

                height = entry.contentRect.height
                sendEmbedHeight()
            })

            observer.observe(document.body)

            window.addEventListener("message", (event) => {
                if (event.source !== window.parent) return
                if (event.data !== "getEmbedHeight") return
                sendEmbedHeight()
            })
        <\/script>
    <body>
</html>
`,d={...Z,...t};return t.height||(d.height=c+`px`),o(`iframe`,{ref:r,style:d,srcDoc:u})}function G({html:e,style:t}){let r=n();return s(()=>{let t=r.current;if(t)return t.innerHTML=e,q(t),()=>{t.innerHTML=``}},[e]),o(`div`,{ref:r,style:{...Q,...t}})}function K({html:e,style:t}){return o(`div`,{style:{...Q,...t},dangerouslySetInnerHTML:{__html:e}})}function q(e){if(e instanceof Element&&e.tagName===`SCRIPT`){let t=document.createElement(`script`);t.text=e.innerHTML;for(let{name:n,value:r}of e.attributes)t.setAttribute(n,r);e.parentElement.replaceChild(t,e)}else for(let t of e.childNodes)q(t)}function J(){return o(`div`,{className:`framerInternalUI-componentPlaceholder`,style:{...h,overflow:`hidden`},children:o(`div`,{style:$,children:`Loading…`})})}function Y({message:e,style:t}){return o(`div`,{className:`framerInternalUI-errorPlaceholder`,style:{minHeight:X(t),...h,overflow:`hidden`,...t},children:o(`div`,{style:$,children:e})})}function X(e){if(!e.height)return 200}var Z,Q,$,te=e((()=>{r(),l(),t(),p(),R(),ee(z,{type:{type:f.Enum,defaultValue:`url`,displaySegmentedControl:!0,options:[`url`,`html`],optionTitles:[`URL`,`HTML`]},url:{title:`URL`,type:f.String,description:`Some websites don’t support embedding.`,hidden(e){return e.type!==`url`}},html:{title:`HTML`,type:f.String,displayTextArea:!0,hidden(e){return e.type!==`html`}},border:{title:`Border`,type:f.Border,optional:!0,hidden(e){return e.type!==`url`}},radius:{type:f.BorderRadius,title:`Radius`,hidden(e){return e.type!==`url`}},zoom:{title:`Zoom`,defaultValue:1,type:f.Number,hidden(e){return e.type!==`url`},min:.1,max:1,step:.1,displayStepper:!0}}),Z={width:`100%`,height:`100%`,border:`none`},Q={width:`100%`,height:`100%`,display:`flex`,flexDirection:`column`,justifyContent:`center`,alignItems:`center`},$={textAlign:`center`,minWidth:140}}));export{P as a,F as i,te as n,O as o,L as r,_ as s,z as t};
//# sourceMappingURL=Embed.Do64nlxL.mjs.map