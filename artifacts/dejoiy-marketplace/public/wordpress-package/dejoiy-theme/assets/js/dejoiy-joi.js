/**
 * Dejoiy — Joi AI Mascot Widget (WordPress)
 * Character: cute bubble-body girl with eyelashes, pink cheeks, arms, shopping bag.
 * Cursor tilt interaction, floating animation, chat window with role-based greetings.
 */
(function () {
    'use strict';

    var cfg      = window.DejoiyConfig || {};
    var apiUrl   = cfg.apiUrl   || '';
    var userRole = cfg.userRole || 'customer';
    if (!apiUrl) return;

    var sessionId = null;
    var isOpen    = false;

    /* ── Role metadata ─────────────────────────────────────── */
    var ROLE_META = {
        customer:   { label: 'Joi Assistant',   badge: 'Customer',   badgeStyle: 'background:rgba(125,211,252,0.2);color:#bae6fd;', hdr: 'linear-gradient(135deg,#0B2D5B,#1a4a8a)', gold: false },
        seller:     { label: 'Joi for Sellers', badge: 'Seller',     badgeStyle: 'background:rgba(252,211,77,0.2);color:#fcd34d;',  hdr: 'linear-gradient(135deg,#0B2D5B,#1e3a5f)', gold: false },
        admin:      { label: 'Joi Admin',       badge: 'Admin',      badgeStyle: 'background:rgba(196,181,253,0.2);color:#c4b5fd;', hdr: 'linear-gradient(135deg,#1e0b4a,#0B2D5B)', gold: false },
        superadmin: { label: 'Joi · Super Admin', badge: 'Super Admin', badgeStyle: 'background:rgba(245,183,0,0.2);color:#F5B700;', hdr: 'linear-gradient(135deg,#071a36,#0B2D5B)', gold: true },
    };
    var GREETINGS = {
        customer:   'Hi there! I\'m Joi 💙 I\'m here to help you find amazing products, track your orders, and make your Dejoiy experience joyful! What can I do for you? ✨',
        seller:     'Hey! I\'m Joi, your seller bestie 🛍️ I\'m here to help you run your store, grow your sales, and make the most of Dejoiy. Ask me anything! 💙',
        admin:      'Hello! I\'m Joi, your platform admin companion 🛡️ I can help you manage sellers, track performance, and handle anything you need. Let\'s go! 💙',
        superadmin: 'Welcome back! I\'m Joi with full Super Admin powers ⚡ Just tell me what to do and I\'ll make it happen instantly! 💙',
    };
    var SUGGESTIONS = {
        customer:   ['Find products', 'Track my order', 'Help with returns', 'What is Dejoiy Express?'],
        seller:     ['How do payouts work?', 'Add products via CSV', 'Manage staff roles', 'Seller policies'],
        admin:      ['Platform stats', 'Pending sellers', 'Disputed orders', 'Messages inbox'],
        superadmin: ['Platform stats', 'List all sellers', 'Add a product', 'Update commission rate'],
    };

    var meta = ROLE_META[userRole] || ROLE_META.customer;
    var isGold = meta.gold;

    /* ── SVG Color tokens ──────────────────────────────────── */
    var C1 = isGold ? '#FFE066' : '#7DF0FF';
    var C2 = isGold ? '#F5B700' : '#00CFFF';
    var C3 = isGold ? '#9a6c00' : '#0B2D5B';
    var C4 = isGold ? '#4a3000' : '#071a36';
    var glowColor = isGold ? 'rgba(245,183,0,0.55)' : 'rgba(0,207,255,0.55)';

    /* ── Build Joi SVG character (full body) ────────────────── */
    function joiSVG(w, h) {
        var id = 'joi-wp-' + userRole;
        return [
            '<svg width="' + w + '" height="' + h + '" viewBox="0 0 100 135" xmlns="http://www.w3.org/2000/svg" style="display:block">',
            '<defs>',
            '<radialGradient id="bg' + id + '" cx="34%" cy="28%" r="68%">',
            '<stop offset="0%" stop-color="' + C1 + '"/>',
            '<stop offset="38%" stop-color="' + C2 + '"/>',
            '<stop offset="72%" stop-color="' + C3 + '"/>',
            '<stop offset="100%" stop-color="' + C4 + '"/>',
            '</radialGradient>',
            '<radialGradient id="sh' + id + '" cx="50%" cy="50%" r="50%">',
            '<stop offset="0%" stop-color="rgba(255,255,255,0.9)"/>',
            '<stop offset="100%" stop-color="rgba(255,255,255,0)"/>',
            '</radialGradient>',
            '<radialGradient id="ck' + id + '" cx="50%" cy="50%" r="50%">',
            '<stop offset="0%" stop-color="#FF9EB5" stop-opacity="0.9"/>',
            '<stop offset="100%" stop-color="#FF9EB5" stop-opacity="0"/>',
            '</radialGradient>',
            '<filter id="gl' + id + '" x="-40%" y="-40%" width="180%" height="180%">',
            '<feGaussianBlur stdDeviation="4" result="blur"/>',
            '<feFlood flood-color="' + glowColor + '" flood-opacity="0.6" result="color"/>',
            '<feComposite in="color" in2="blur" operator="in" result="shadow"/>',
            '<feMerge><feMergeNode in="shadow"/><feMergeNode in="SourceGraphic"/></feMerge>',
            '</filter>',
            '</defs>',
            /* shadow */
            '<ellipse cx="50" cy="130" rx="32" ry="5" fill="' + C3 + '" opacity="0.18"/>',
            /* feet */
            '<ellipse cx="37" cy="123" rx="8.5" ry="5" fill="' + C2 + '" opacity="0.85"/>',
            '<ellipse cx="63" cy="123" rx="8.5" ry="5" fill="' + C2 + '" opacity="0.85"/>',
            /* left arm waving */
            '<path d="M23 63 Q9 55 7 42" stroke="' + C2 + '" stroke-width="7.5" stroke-linecap="round" fill="none"/>',
            '<circle cx="7" cy="38" r="6.5" fill="' + C2 + '"/>',
            '<circle cx="2" cy="33" r="3.5" fill="' + C1 + '" opacity="0.9"/>',
            '<circle cx="8" cy="31" r="3.5" fill="' + C1 + '" opacity="0.9"/>',
            '<circle cx="14" cy="32" r="3.5" fill="' + C1 + '" opacity="0.9"/>',
            /* right arm holding bag */
            '<path d="M77 63 Q91 58 96 70" stroke="' + C2 + '" stroke-width="7.5" stroke-linecap="round" fill="none"/>',
            '<circle cx="97" cy="74" r="5.5" fill="' + C2 + '"/>',
            /* shopping bag */
            '<rect x="90" y="75" width="20" height="17" rx="3.5" fill="#F5B700"/>',
            '<rect x="90" y="75" width="20" height="5" rx="2" fill="#e6a800" opacity="0.7"/>',
            '<path d="M93 75 Q93 69 100 69 Q107 69 107 75" stroke="white" stroke-width="1.8" fill="none" stroke-linecap="round"/>',
            '<text x="100" y="87" font-family="Arial,sans-serif" font-size="8" font-weight="800" fill="#0B2D5B" text-anchor="middle">D</text>',
            '<rect x="91" y="76" width="7" height="3" rx="1.5" fill="rgba(255,255,255,0.35)"/>',
            /* body */
            '<circle cx="50" cy="70" r="48" fill="url(#bg' + id + ')" filter="url(#gl' + id + ')"/>',
            /* D watermark */
            '<text x="50" y="84" font-family="Arial,sans-serif" font-size="42" font-weight="800" fill="rgba(255,255,255,0.10)" text-anchor="middle">D</text>',
            /* gloss */
            '<ellipse cx="34" cy="46" rx="15" ry="10" fill="url(#sh' + id + ')" opacity="0.8"/>',
            /* cheeks */
            '<ellipse cx="27" cy="76" rx="10" ry="7" fill="url(#ck' + id + ')"/>',
            '<ellipse cx="73" cy="76" rx="10" ry="7" fill="url(#ck' + id + ')"/>',
            /* left eye */
            '<ellipse cx="38" cy="63" rx="10" ry="11" fill="white"/>',
            '<ellipse cx="39" cy="64.5" rx="6" ry="7" fill="' + C3 + '"/>',
            '<ellipse cx="39.5" cy="65.5" rx="3.5" ry="4" fill="' + C4 + '"/>',
            '<ellipse cx="43" cy="61" rx="2.8" ry="2.2" fill="white" opacity="0.92"/>',
            '<path d="M28 58 Q38 54 48 58" stroke="' + C3 + '" stroke-width="1.5" fill="none" stroke-linecap="round"/>',
            '<line x1="30" y1="57" x2="27" y2="53" stroke="' + C3 + '" stroke-width="1.6" stroke-linecap="round"/>',
            '<line x1="37" y1="53" x2="37" y2="49" stroke="' + C3 + '" stroke-width="1.6" stroke-linecap="round"/>',
            '<line x1="45" y1="55" x2="48" y2="52" stroke="' + C3 + '" stroke-width="1.6" stroke-linecap="round"/>',
            /* right eye */
            '<ellipse cx="62" cy="63" rx="10" ry="11" fill="white"/>',
            '<ellipse cx="63" cy="64.5" rx="6" ry="7" fill="' + C3 + '"/>',
            '<ellipse cx="63.5" cy="65.5" rx="3.5" ry="4" fill="' + C4 + '"/>',
            '<ellipse cx="67" cy="61" rx="2.8" ry="2.2" fill="white" opacity="0.92"/>',
            '<path d="M52 58 Q62 54 72 58" stroke="' + C3 + '" stroke-width="1.5" fill="none" stroke-linecap="round"/>',
            '<line x1="54" y1="57" x2="51" y2="53" stroke="' + C3 + '" stroke-width="1.6" stroke-linecap="round"/>',
            '<line x1="61" y1="53" x2="61" y2="49" stroke="' + C3 + '" stroke-width="1.6" stroke-linecap="round"/>',
            '<line x1="69" y1="55" x2="72" y2="52" stroke="' + C3 + '" stroke-width="1.6" stroke-linecap="round"/>',
            /* smile */
            '<path d="M41 82 Q50 91 59 82" stroke="white" stroke-width="2.8" stroke-linecap="round" fill="none"/>',
            '</svg>',
        ].join('');
    }

    /* ── Build Joi face SVG (for header & avatars) ─────────── */
    function joiFaceSVG(size) {
        var id = 'joiface-wp-' + userRole + size;
        return [
            '<svg width="' + size + '" height="' + size + '" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg" style="flex-shrink:0">',
            '<defs>',
            '<radialGradient id="fg' + id + '" cx="35%" cy="28%" r="68%"><stop offset="0%" stop-color="' + C1 + '"/><stop offset="40%" stop-color="' + C2 + '"/><stop offset="80%" stop-color="' + C3 + '"/><stop offset="100%" stop-color="' + C4 + '"/></radialGradient>',
            '<radialGradient id="fs' + id + '" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="rgba(255,255,255,0.85)"/><stop offset="100%" stop-color="rgba(255,255,255,0)"/></radialGradient>',
            '</defs>',
            '<circle cx="30" cy="30" r="29" fill="url(#fg' + id + ')"/>',
            '<ellipse cx="20" cy="19" rx="9" ry="6" fill="url(#fs' + id + ')" opacity="0.7"/>',
            '<ellipse cx="14" cy="33" rx="6" ry="4" fill="#FF9EB5" opacity="0.5"/>',
            '<ellipse cx="46" cy="33" rx="6" ry="4" fill="#FF9EB5" opacity="0.5"/>',
            /* left eye */
            '<ellipse cx="22" cy="27" rx="6.5" ry="7.5" fill="white"/>',
            '<ellipse cx="22.5" cy="28" rx="3.8" ry="4.5" fill="' + C3 + '"/>',
            '<ellipse cx="25" cy="25" rx="2" ry="1.6" fill="white" opacity="0.9"/>',
            '<line x1="17" y1="21" x2="15" y2="18" stroke="' + C3 + '" stroke-width="1.2" stroke-linecap="round"/>',
            '<line x1="22" y1="19" x2="22" y2="16" stroke="' + C3 + '" stroke-width="1.2" stroke-linecap="round"/>',
            '<line x1="28" y1="21" x2="30" y2="18" stroke="' + C3 + '" stroke-width="1.2" stroke-linecap="round"/>',
            /* right eye */
            '<ellipse cx="38" cy="27" rx="6.5" ry="7.5" fill="white"/>',
            '<ellipse cx="38.5" cy="28" rx="3.8" ry="4.5" fill="' + C3 + '"/>',
            '<ellipse cx="41" cy="25" rx="2" ry="1.6" fill="white" opacity="0.9"/>',
            '<line x1="33" y1="21" x2="31" y2="18" stroke="' + C3 + '" stroke-width="1.2" stroke-linecap="round"/>',
            '<line x1="38" y1="19" x2="38" y2="16" stroke="' + C3 + '" stroke-width="1.2" stroke-linecap="round"/>',
            '<line x1="44" y1="21" x2="46" y2="18" stroke="' + C3 + '" stroke-width="1.2" stroke-linecap="round"/>',
            /* smile */
            '<path d="M24 38 Q30 44 36 38" stroke="white" stroke-width="2" stroke-linecap="round" fill="none"/>',
            '</svg>',
        ].join('');
    }

    /* ── CSS Keyframes ─────────────────────────────────────── */
    var styleEl = document.createElement('style');
    styleEl.textContent = [
        '@keyframes djFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}',
        '@keyframes djPulse{0%,100%{transform:scale(1);opacity:.5}50%{transform:scale(1.7);opacity:0}}',
        '@keyframes djPulse2{0%,100%{transform:scale(1);opacity:.35}50%{transform:scale(1.45);opacity:0}}',
        '@keyframes djDot{0%,100%{opacity:1}50%{opacity:.4}}',
        '@keyframes djBounce{0%,80%,100%{transform:translateY(0)}40%{transform:translateY(-5px)}}',
    ].join('');
    document.head.appendChild(styleEl);

    /* ── Build full widget HTML ────────────────────────────── */
    var greet = GREETINGS[userRole] || GREETINGS.customer;
    var suggs  = SUGGESTIONS[userRole] || SUGGESTIONS.customer;

    var widget = document.createElement('div');
    widget.id = 'dejoiy-joi-widget';
    widget.style.cssText = 'position:fixed;bottom:20px;right:20px;z-index:2147483647;display:flex;flex-direction:column;align-items:flex-end;font-family:system-ui,-apple-system,sans-serif;';

    widget.innerHTML = [
        /* ── Chat window ── */
        '<div id="djw" style="display:none;flex-direction:column;width:380px;max-width:calc(100vw - 40px);border-radius:20px;overflow:hidden;box-shadow:0 20px 60px rgba(11,45,91,0.3);margin-bottom:14px;height:510px;background:#f8fafc;">',
            /* header */
            '<div style="background:' + meta.hdr + ';padding:12px 14px;display:flex;align-items:center;gap:10px;flex-shrink:0;">',
                '<div style="animation:djFloat 2.5s ease-in-out infinite;flex-shrink:0;">' + joiFaceSVG(46) + '</div>',
                '<div style="flex:1;min-width:0;">',
                    '<div style="font-size:14px;font-weight:700;color:#fff;">' + meta.label + ' ✨</div>',
                    '<div style="font-size:11px;color:rgba(255,255,255,0.72);display:flex;align-items:center;gap:6px;margin-top:3px;flex-wrap:wrap;">',
                        '<span style="width:6px;height:6px;border-radius:50%;background:#4ade80;display:inline-block;animation:djDot 1.5s ease-in-out infinite;"></span>',
                        'Online · Powered by Joy!',
                        '<span style="font-size:10px;font-weight:700;padding:2px 8px;border-radius:20px;' + meta.badgeStyle + '">' + meta.badge + '</span>',
                    '</div>',
                '</div>',
                '<button id="djclose" style="background:none;border:none;color:rgba(255,255,255,0.7);cursor:pointer;font-size:22px;line-height:1;padding:2px;">×</button>',
            '</div>',
            /* messages */
            '<div id="djmsgs" style="flex:1;overflow-y:auto;padding:16px;display:flex;flex-direction:column;gap:12px;background:#f8fafc;">',
                '<div style="display:flex;align-items:flex-end;gap:8px;">',
                    joiFaceSVG(26),
                    '<div style="max-width:80%;background:#fff;border:1px solid #e2e8f0;border-radius:16px 16px 16px 4px;padding:10px 14px;font-size:13px;color:#1e293b;line-height:1.5;box-shadow:0 1px 4px rgba(0,0,0,0.06);">' + greet + '</div>',
                '</div>',
            '</div>',
            /* suggestions */
            '<div id="djsug" style="padding:10px 14px;background:#fff;border-top:1px solid #f1f5f9;display:flex;flex-wrap:wrap;gap:6px;flex-shrink:0;">',
                suggs.map(function(s){ return '<button class="djsugbtn" style="font-size:11px;background:rgba(11,45,91,0.06);color:#0B2D5B;border:none;padding:6px 12px;border-radius:20px;cursor:pointer;font-weight:600;transition:background .2s;">' + s + '</button>'; }).join(''),
            '</div>',
            /* input */
            '<div style="display:flex;gap:8px;padding:12px;background:#fff;border-top:1px solid #f1f5f9;flex-shrink:0;">',
                '<input id="djinput" type="text" placeholder="Ask Joi anything..." style="flex:1;border:1.5px solid #e2e8f0;border-radius:24px;padding:9px 16px;font-size:13px;outline:none;"/>',
                '<button id="djsend" style="background:#0B2D5B;color:#fff;border:none;border-radius:50%;width:40px;height:40px;cursor:pointer;display:flex;align-items:center;justify-content:center;flex-shrink:0;transition:background .2s;">',
                    '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>',
                '</button>',
            '</div>',
        '</div>',

        /* ── Floating Joi character ── */
        '<div style="position:relative;margin-top:4px;">',
            /* pulse rings */
            '<div class="djpulse1" style="position:absolute;left:50%;bottom:8px;transform:translateX(-50%);width:72px;height:40px;border-radius:50%;background:' + (isGold ? 'rgba(245,183,0,0.35)' : 'rgba(0,207,255,0.35)') + ';animation:djPulse 2.2s ease-out infinite;pointer-events:none;"></div>',
            '<div class="djpulse2" style="position:absolute;left:50%;bottom:8px;transform:translateX(-50%);width:72px;height:40px;border-radius:50%;background:' + (isGold ? 'rgba(245,183,0,0.2)' : 'rgba(11,45,91,0.25)') + ';animation:djPulse2 2.2s ease-out infinite .45s;pointer-events:none;"></div>',
            /* character button */
            '<button id="djball" style="background:none;border:none;cursor:pointer;padding:0;display:block;animation:djFloat 3.2s ease-in-out infinite;filter:drop-shadow(0 8px 20px ' + (isGold ? 'rgba(245,183,0,0.45)' : 'rgba(0,207,255,0.45)') + ');" aria-label="Open Joi AI">',
                joiSVG(80, 108),
            '</button>',
            /* notification dot */
            '<span id="djnotif" style="position:absolute;top:4px;right:2px;width:14px;height:14px;background:#F5B700;border-radius:50%;border:2px solid #fff;animation:djDot 1.5s ease-in-out infinite;"></span>',
            /* tooltip */
            '<div id="djtip" style="position:absolute;right:calc(100% + 10px);bottom:40px;background:#fff;color:#0B2D5B;font-size:12px;font-weight:700;padding:7px 13px;border-radius:20px;box-shadow:0 4px 16px rgba(11,45,91,0.15);white-space:nowrap;border:1px solid rgba(11,45,91,0.08);pointer-events:none;">💙 Ask Joi!</div>',
        '</div>',
    ].join('');

    document.body.appendChild(widget);

    /* ── References ──────────────────────────────────────── */
    var djw    = document.getElementById('djw');
    var djball = document.getElementById('djball');
    var djclose= document.getElementById('djclose');
    var djmsgs = document.getElementById('djmsgs');
    var djinput= document.getElementById('djinput');
    var djsend = document.getElementById('djsend');
    var djsug  = document.getElementById('djsug');
    var djnotif= document.getElementById('djnotif');
    var djtip  = document.getElementById('djtip');

    /* ── Toggle ─────────────────────────────────────────── */
    function openChat() {
        isOpen = true;
        djw.style.display = 'flex';
        djnotif.style.display = 'none';
        djtip.style.display   = 'none';
        setTimeout(function(){ djinput && djinput.focus(); }, 120);
    }
    function closeChat() {
        isOpen = false;
        djw.style.display = 'none';
    }
    djball.addEventListener('click', function(){ isOpen ? closeChat() : openChat(); });
    djclose.addEventListener('click', closeChat);

    /* ── Cursor tilt interaction ─────────────────────────── */
    document.addEventListener('mousemove', function(e) {
        if (isOpen || !djball) return;
        var rect = djball.getBoundingClientRect();
        var cx = rect.left + rect.width / 2;
        var cy = rect.top  + rect.height / 2;
        var dx = (e.clientX - cx) / window.innerWidth;
        var dy = (e.clientY - cy) / window.innerHeight;
        var dist = Math.sqrt(dx*dx + dy*dy);
        if (dist < 0.35) {
            djball.style.transform = 'perspective(400px) rotateY(' + (dx*20) + 'deg) rotateX(' + (-dy*15) + 'deg)';
        } else {
            djball.style.transform = '';
        }
    });

    /* ── Suggestion buttons ─────────────────────────────── */
    djsug.addEventListener('click', function(e) {
        if (e.target.classList.contains('djsugbtn')) {
            sendMessage(e.target.textContent);
            djsug.style.display = 'none';
        }
    });

    /* ── Input ──────────────────────────────────────────── */
    djinput.addEventListener('keydown', function(e){ if (e.key === 'Enter') sendMessage(); });
    djinput.addEventListener('focus', function(){ djinput.style.borderColor = '#0B2D5B'; });
    djinput.addEventListener('blur',  function(){ djinput.style.borderColor = '#e2e8f0'; });
    djsend.addEventListener('click', function(){ sendMessage(); });
    djsend.addEventListener('mouseenter', function(){ djsend.style.background = '#0d3577'; });
    djsend.addEventListener('mouseleave', function(){ djsend.style.background = '#0B2D5B'; });

    /* ── Append message ─────────────────────────────────── */
    function appendMsg(role, text) {
        var wrap = document.createElement('div');
        wrap.style.cssText = 'display:flex;align-items:flex-end;gap:8px;' + (role === 'user' ? 'justify-content:flex-end;' : '');
        if (role === 'joi') {
            var av = document.createElement('div');
            av.innerHTML = joiFaceSVG(26);
            wrap.appendChild(av);
        }
        var bubble = document.createElement('div');
        bubble.style.cssText = 'max-width:80%;border-radius:16px;padding:10px 14px;font-size:13px;line-height:1.5;' +
            (role === 'user'
                ? 'background:#0B2D5B;color:#fff;border-radius:16px 16px 4px 16px;'
                : 'background:#fff;border:1px solid #e2e8f0;color:#1e293b;border-radius:16px 16px 16px 4px;box-shadow:0 1px 4px rgba(0,0,0,0.06);');
        bubble.textContent = text;
        wrap.appendChild(bubble);
        djmsgs.appendChild(wrap);
        djmsgs.scrollTop = djmsgs.scrollHeight;
        return bubble;
    }

    /* ── Send message ────────────────────────────────────── */
    function sendMessage(text) {
        text = text || djinput.value.trim();
        if (!text) return;
        djinput.value = '';
        djsend.disabled = true;
        djsug.style.display = 'none';
        appendMsg('user', text);
        var typing = appendMsg('joi', '• • •');

        fetch(apiUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ message: text, sessionId: sessionId, userRole: userRole }),
        })
        .then(function(r){ return r.json(); })
        .then(function(d){
            sessionId = d.sessionId;
            typing.textContent = d.reply || 'Let me think about that 💙';
        })
        .catch(function(){
            typing.textContent = 'Oops! Connection hiccup. Please try again 💙';
        })
        .finally(function(){
            djsend.disabled = false;
            djmsgs.scrollTop = djmsgs.scrollHeight;
        });
    }

})();
