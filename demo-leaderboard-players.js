/**
 * demo-leaderboard-players.js
 * ═══════════════════════════════════════════════════════════════════
 * Initializes demo players for the weekly leaderboard
 * These demo players appear to all users at same ranking, XP, and winnings
 * When real user's XP crosses demo player's XP, real user name replaces demo player
 * Demo players are stored in localStorage and do NOT use Firebase
 * ═══════════════════════════════════════════════════════════════════
 */

(function() {
  'use strict';

  // Demo player avatar emoji map
  const DEMO_AVATAR_MAP = {
    'av_fire': '🔥',
    'av_lightning': '⚡',
    'av_rocket': '🚀',
    'av_crown': '👑',
    'av_diamond': '💎',
    'av_ninja': '🥷',
    'av_wizard': '🧙‍♂️',
    'av_robot': '🤖',
    'av_astronaut': '👨‍🚀',
    'av_dragon': '🐉',
    'av_legend': '⭐',
    'av_phoenix': '🦅',
    'av_unicorn': '🦄',
    'av_genius': '🧠',
    'av_king': '🤴',
    'av_lion': '🦁',
    'av_eagle': '🦅',
    'av_bear': '🐻',
    'av_snake': '🐍',
    'av_fox': '🦊'
  };

  // WEEKLY demo players - XP earned THIS WEEK (lower amounts - 1/100 of all-time)
  const DEMO_PLAYERS_WEEKLY = [
    { uid: 'demo_1', name: 'Arjun Singh', xp: 4563, wins: 91, coins: 456, avatar: 'av_fire' },
    { uid: 'demo_2', name: 'Priya Sharma', xp: 4215, wins: 84, coins: 421, avatar: 'av_lightning' },
    { uid: 'demo_3', name: 'Rajesh Kumar', xp: 3892, wins: 78, coins: 389, avatar: 'av_rocket' },
    { uid: 'demo_4', name: 'Neha Patel', xp: 3548, wins: 71, coins: 354, avatar: 'av_crown' },
    { uid: 'demo_5', name: 'Vikram Reddy', xp: 3275, wins: 65, coins: 327, avatar: 'av_diamond' },
    { uid: 'demo_6', name: 'Anjali Verma', xp: 2934, wins: 59, coins: 293, avatar: 'av_ninja' },
    { uid: 'demo_7', name: 'Aditya Gupta', xp: 2681, wins: 54, coins: 268, avatar: 'av_wizard' },
    { uid: 'demo_8', name: 'Deepika Singh', xp: 2456, wins: 49, coins: 245, avatar: 'av_robot' },
    { uid: 'demo_9', name: 'Rohan Malhotra', xp: 2234, wins: 45, coins: 223, avatar: 'av_astronaut' },
    { uid: 'demo_10', name: 'Shreya Nair', xp: 2015, wins: 40, coins: 201, avatar: 'av_dragon' },
    { uid: 'demo_11', name: 'Akshay Tiwari', xp: 1892, wins: 38, coins: 189, avatar: 'av_legend' },
    { uid: 'demo_12', name: 'Tanvi Ghosh', xp: 1764, wins: 35, coins: 176, avatar: 'av_phoenix' },
    { uid: 'demo_13', name: 'Varun Joshi', xp: 1648, wins: 33, coins: 164, avatar: 'av_unicorn' },
    { uid: 'demo_14', name: 'Pooja Das', xp: 1523, wins: 30, coins: 152, avatar: 'av_genius' },
    { uid: 'demo_15', name: 'Himanshu Singh', xp: 1412, wins: 28, coins: 141, avatar: 'av_king' },
    { uid: 'demo_16', name: 'Isha Kapoor', xp: 1385, wins: 28, coins: 138, avatar: 'av_lion' },
    { uid: 'demo_17', name: 'Nikhil Pandey', xp: 1321, wins: 26, coins: 132, avatar: 'av_eagle' },
    { uid: 'demo_18', name: 'Sana Khan', xp: 1289, wins: 26, coins: 128, avatar: 'av_bear' },
    { uid: 'demo_19', name: 'Karan Desai', xp: 1254, wins: 25, coins: 125, avatar: 'av_snake' },
    { uid: 'demo_20', name: 'Meera Iyer', xp: 1215, wins: 24, coins: 121, avatar: 'av_fox' },
    { uid: 'demo_21', name: 'Aryan Saxena', xp: 1184, wins: 24, coins: 118, avatar: 'av_fire' },
    { uid: 'demo_22', name: 'Diya Bose', xp: 1152, wins: 23, coins: 115, avatar: 'av_lightning' },
    { uid: 'demo_23', name: 'Sameer Chopra', xp: 1120, wins: 22, coins: 112, avatar: 'av_rocket' },
    { uid: 'demo_24', name: 'Riya Mehta', xp: 1089, wins: 22, coins: 108, avatar: 'av_crown' },
    { uid: 'demo_25', name: 'Harsh Pandya', xp: 1056, wins: 21, coins: 105, avatar: 'av_diamond' },
    { uid: 'demo_26', name: 'Nishi Rao', xp: 1024, wins: 20, coins: 102, avatar: 'av_ninja' },
    { uid: 'demo_27', name: 'Bhavesh Kumar', xp: 992, wins: 20, coins: 99, avatar: 'av_wizard' },
    { uid: 'demo_28', name: 'Priya Singh', xp: 965, wins: 19, coins: 96, avatar: 'av_robot' },
    { uid: 'demo_29', name: 'Raj Verma', xp: 934, wins: 19, coins: 93, avatar: 'av_astronaut' },
    { uid: 'demo_30', name: 'Divya Nambiar', xp: 901, wins: 18, coins: 90, avatar: 'av_dragon' },
    { uid: 'demo_31', name: 'Vivaan Malhotra', xp: 875, wins: 18, coins: 87, avatar: 'av_legend' },
    { uid: 'demo_32', name: 'Ananya Pathak', xp: 848, wins: 17, coins: 84, avatar: 'av_phoenix' },
    { uid: 'demo_33', name: 'Siddharth Roy', xp: 821, wins: 16, coins: 82, avatar: 'av_unicorn' },
    { uid: 'demo_34', name: 'Kavya Mishra', xp: 795, wins: 16, coins: 79, avatar: 'av_genius' },
    { uid: 'demo_35', name: 'Amar Patel', xp: 768, wins: 15, coins: 76, avatar: 'av_king' },
    { uid: 'demo_36', name: 'Neelu Gupta', xp: 742, wins: 15, coins: 74, avatar: 'av_lion' },
    { uid: 'demo_37', name: 'Jatin Bhatt', xp: 715, wins: 14, coins: 71, avatar: 'av_eagle' },
    { uid: 'demo_38', name: 'Simran Kaur', xp: 689, wins: 14, coins: 68, avatar: 'av_bear' },
    { uid: 'demo_39', name: 'Advik Sharma', xp: 662, wins: 13, coins: 66, avatar: 'av_snake' },
    { uid: 'demo_40', name: 'Zoya Khan', xp: 635, wins: 13, coins: 63, avatar: 'av_fox' },
    { uid: 'demo_41', name: 'Nishan Singh', xp: 608, wins: 12, coins: 60, avatar: 'av_fire' },
    { uid: 'demo_42', name: 'Aarav Reddy', xp: 582, wins: 12, coins: 58, avatar: 'av_lightning' },
    { uid: 'demo_43', name: 'Manya Chatterjee', xp: 555, wins: 11, coins: 55, avatar: 'av_rocket' },
    { uid: 'demo_44', name: 'Roshan Nath', xp: 528, wins: 11, coins: 52, avatar: 'av_crown' },
    { uid: 'demo_45', name: 'Shruti Iyer', xp: 501, wins: 10, coins: 50, avatar: 'av_diamond' },
    { uid: 'demo_46', name: 'Harish Bhat', xp: 475, wins: 10, coins: 47, avatar: 'av_ninja' },
    { uid: 'demo_47', name: 'Lia Mukerjee', xp: 448, wins: 9, coins: 44, avatar: 'av_wizard' },
    { uid: 'demo_48', name: 'Vikrant Singh', xp: 421, wins: 8, coins: 42, avatar: 'av_robot' },
    { uid: 'demo_49', name: 'Poorna Mishra', xp: 395, wins: 8, coins: 39, avatar: 'av_astronaut' },
    { uid: 'demo_50', name: 'Sarthak Patel', xp: 368, wins: 7, coins: 36, avatar: 'av_dragon' }
  ];

  // ALL-TIME demo players - LIFETIME XP (100x higher - cumulative over many weeks)
  const DEMO_PLAYERS_ALLTIME = [
    { uid: 'demo_1', name: 'Arjun Singh', xp: 456300, wins: 912, coins: 45630, avatar: 'av_fire' },
    { uid: 'demo_2', name: 'Priya Sharma', xp: 421500, wins: 843, coins: 42150, avatar: 'av_lightning' },
    { uid: 'demo_3', name: 'Rajesh Kumar', xp: 389200, wins: 778, coins: 38920, avatar: 'av_rocket' },
    { uid: 'demo_4', name: 'Neha Patel', xp: 354800, wins: 709, coins: 35480, avatar: 'av_crown' },
    { uid: 'demo_5', name: 'Vikram Reddy', xp: 327500, wins: 655, coins: 32750, avatar: 'av_diamond' },
    { uid: 'demo_6', name: 'Anjali Verma', xp: 293400, wins: 587, coins: 29340, avatar: 'av_ninja' },
    { uid: 'demo_7', name: 'Aditya Gupta', xp: 268100, wins: 536, coins: 26810, avatar: 'av_wizard' },
    { uid: 'demo_8', name: 'Deepika Singh', xp: 245600, wins: 491, coins: 24560, avatar: 'av_robot' },
    { uid: 'demo_9', name: 'Rohan Malhotra', xp: 223400, wins: 446, coins: 22340, avatar: 'av_astronaut' },
    { uid: 'demo_10', name: 'Shreya Nair', xp: 201500, wins: 403, coins: 20150, avatar: 'av_dragon' },
    { uid: 'demo_11', name: 'Akshay Tiwari', xp: 189200, wins: 384, coins: 18920, avatar: 'av_legend' },
    { uid: 'demo_12', name: 'Tanvi Ghosh', xp: 176400, wins: 353, coins: 17640, avatar: 'av_phoenix' },
    { uid: 'demo_13', name: 'Varun Joshi', xp: 164800, wins: 329, coins: 16480, avatar: 'av_unicorn' },
    { uid: 'demo_14', name: 'Pooja Das', xp: 152300, wins: 304, coins: 15230, avatar: 'av_genius' },
    { uid: 'demo_15', name: 'Himanshu Singh', xp: 141200, wins: 281, coins: 14120, avatar: 'av_king' },
    { uid: 'demo_16', name: 'Isha Kapoor', xp: 138500, wins: 277, coins: 13850, avatar: 'av_lion' },
    { uid: 'demo_17', name: 'Nikhil Pandey', xp: 132100, wins: 264, coins: 13210, avatar: 'av_eagle' },
    { uid: 'demo_18', name: 'Sana Khan', xp: 128900, wins: 258, coins: 12890, avatar: 'av_bear' },
    { uid: 'demo_19', name: 'Karan Desai', xp: 125400, wins: 251, coins: 12540, avatar: 'av_snake' },
    { uid: 'demo_20', name: 'Meera Iyer', xp: 121500, wins: 243, coins: 12150, avatar: 'av_fox' },
    { uid: 'demo_21', name: 'Aryan Saxena', xp: 118400, wins: 236, coins: 11840, avatar: 'av_fire' },
    { uid: 'demo_22', name: 'Diya Bose', xp: 115200, wins: 230, coins: 11520, avatar: 'av_lightning' },
    { uid: 'demo_23', name: 'Sameer Chopra', xp: 112000, wins: 224, coins: 11200, avatar: 'av_rocket' },
    { uid: 'demo_24', name: 'Riya Mehta', xp: 108900, wins: 217, coins: 10890, avatar: 'av_crown' },
    { uid: 'demo_25', name: 'Harsh Pandya', xp: 105600, wins: 211, coins: 10560, avatar: 'av_diamond' },
    { uid: 'demo_26', name: 'Nishi Rao', xp: 102400, wins: 204, coins: 10240, avatar: 'av_ninja' },
    { uid: 'demo_27', name: 'Bhavesh Kumar', xp: 99200, wins: 198, coins: 9920, avatar: 'av_wizard' },
    { uid: 'demo_28', name: 'Priya Singh', xp: 96500, wins: 193, coins: 9650, avatar: 'av_robot' },
    { uid: 'demo_29', name: 'Raj Verma', xp: 93400, wins: 187, coins: 9340, avatar: 'av_astronaut' },
    { uid: 'demo_30', name: 'Divya Nambiar', xp: 90100, wins: 180, coins: 9010, avatar: 'av_dragon' },
    { uid: 'demo_31', name: 'Vivaan Malhotra', xp: 87500, wins: 175, coins: 8750, avatar: 'av_legend' },
    { uid: 'demo_32', name: 'Ananya Pathak', xp: 84800, wins: 169, coins: 8480, avatar: 'av_phoenix' },
    { uid: 'demo_33', name: 'Siddharth Roy', xp: 82100, wins: 164, coins: 8210, avatar: 'av_unicorn' },
    { uid: 'demo_34', name: 'Kavya Mishra', xp: 79500, wins: 159, coins: 7950, avatar: 'av_genius' },
    { uid: 'demo_35', name: 'Amar Patel', xp: 76800, wins: 153, coins: 7680, avatar: 'av_king' },
    { uid: 'demo_36', name: 'Neelu Gupta', xp: 74200, wins: 148, coins: 7420, avatar: 'av_lion' },
    { uid: 'demo_37', name: 'Jatin Bhatt', xp: 71500, wins: 143, coins: 7150, avatar: 'av_eagle' },
    { uid: 'demo_38', name: 'Simran Kaur', xp: 68900, wins: 137, coins: 6890, avatar: 'av_bear' },
    { uid: 'demo_39', name: 'Advik Sharma', xp: 66200, wins: 132, coins: 6620, avatar: 'av_snake' },
    { uid: 'demo_40', name: 'Zoya Khan', xp: 63500, wins: 127, coins: 6350, avatar: 'av_fox' },
    { uid: 'demo_41', name: 'Nishan Singh', xp: 60800, wins: 121, coins: 6080, avatar: 'av_fire' },
    { uid: 'demo_42', name: 'Aarav Reddy', xp: 58200, wins: 116, coins: 5820, avatar: 'av_lightning' },
    { uid: 'demo_43', name: 'Manya Chatterjee', xp: 55500, wins: 111, coins: 5550, avatar: 'av_rocket' },
    { uid: 'demo_44', name: 'Roshan Nath', xp: 52800, wins: 105, coins: 5280, avatar: 'av_crown' },
    { uid: 'demo_45', name: 'Shruti Iyer', xp: 50100, wins: 100, coins: 5010, avatar: 'av_diamond' },
    { uid: 'demo_46', name: 'Harish Bhat', xp: 47500, wins: 95, coins: 4750, avatar: 'av_ninja' },
    { uid: 'demo_47', name: 'Lia Mukerjee', xp: 44800, wins: 89, coins: 4480, avatar: 'av_wizard' },
    { uid: 'demo_48', name: 'Vikrant Singh', xp: 42100, wins: 84, coins: 4210, avatar: 'av_robot' },
    { uid: 'demo_49', name: 'Poorna Mishra', xp: 39500, wins: 79, coins: 3950, avatar: 'av_astronaut' },
    { uid: 'demo_50', name: 'Sarthak Patel', xp: 36800, wins: 73, coins: 3680, avatar: 'av_dragon' }
  ];

  /**
   * Initialize demo leaderboard entries
   * Called on page load to populate localStorage
   * Creates TWO sets: WEEKLY (lower XP) and ALL-TIME (higher XP)
   */
  function initializeDemoLeaderboard() {
    try {
      const DEMO_LB_KEY_WEEKLY = 'sscai_demo_lb_entries';
      const DEMO_LB_KEY_ALLTIME = 'sscai_demo_lb_entries_alltime';
      
      // Get week keys to try (in case there's timezone differences)
      const weekKeys = getWeekKeysToCheck();
      const primaryWeekKey = weekKeys[0]; // Use the primary (current) week key
      
      // Check if demo entries already exist
      let demoEntriesWeekly = [];
      let demoEntriesAlltime = [];
      try {
        const stored = localStorage.getItem(DEMO_LB_KEY_WEEKLY);
        if (stored) {
          demoEntriesWeekly = JSON.parse(stored);
        }
      } catch(e) {
        demoEntriesWeekly = [];
      }
      try {
        const stored = localStorage.getItem(DEMO_LB_KEY_ALLTIME);
        if (stored) {
          demoEntriesAlltime = JSON.parse(stored);
        }
      } catch(e) {
        demoEntriesAlltime = [];
      }

      // Check if we already have fresh demo entries
      const now = Date.now();
      const lastInit = localStorage.getItem('sscai_demo_lb_init_time') || 0;
      const needsInit = !demoEntriesWeekly.length || !demoEntriesAlltime.length || (now - parseInt(lastInit)) > 86400000; // 24 hours
      
      if (needsInit) {
        // ═══ CREATE WEEKLY DEMO ENTRIES ═══
        const newDemoEntriesWeekly = [];
        DEMO_PLAYERS_WEEKLY.forEach(player => {
          newDemoEntriesWeekly.push({
            uid: player.uid,
            name: player.name,
            xp: player.xp,
            wins: player.wins,
            coins: player.coins,
            avatar: DEMO_AVATAR_MAP[player.avatar] || '🧑‍🎓',
            avatarId: player.avatar,
            weekKey: primaryWeekKey,  // ← For weekly tab filtering
            _demo: true,
            _type: 'weekly',
            battles: Math.ceil(player.wins * 1.3),
            displayName: player.name,
            email: ''
          });
        });

        // ═══ CREATE ALL-TIME DEMO ENTRIES ═══
        const newDemoEntriesAlltime = [];
        DEMO_PLAYERS_ALLTIME.forEach(player => {
          newDemoEntriesAlltime.push({
            uid: player.uid,
            name: player.name,
            xp: player.xp,
            wins: player.wins,
            coins: player.coins,
            avatar: DEMO_AVATAR_MAP[player.avatar] || '🧑‍🎓',
            avatarId: player.avatar,
            weekKey: 'alltime',  // ← Special marker for all-time (won't match weekly weekKey filter)
            _demo: true,
            _type: 'alltime',
            battles: Math.ceil(player.wins * 1.3),
            displayName: player.name,
            email: ''
          });
        });

        // Store both sets in localStorage
        localStorage.setItem(DEMO_LB_KEY_WEEKLY, JSON.stringify(newDemoEntriesWeekly));
        localStorage.setItem(DEMO_LB_KEY_ALLTIME, JSON.stringify(newDemoEntriesAlltime));
        localStorage.setItem('sscai_demo_lb_init_time', String(now));
        
        console.log('[Demo Leaderboard] ✅ Initialized 50 WEEKLY demo players (XP: 4563 → 368)');
        console.log('[Demo Leaderboard] ✅ Initialized 50 ALL-TIME demo players (XP: 456300 → 36800)');
        console.log('[Demo Leaderboard] 📅 Weekly key:', primaryWeekKey);
        console.log('[Demo Leaderboard] 🌐 All-time key: alltime');
      }
    } catch(error) {
      console.error('[Demo Leaderboard] Error initializing:', error);
    }
  }

  /**
   * Get multiple possible week keys to handle timezone variations
   * Returns array with primary week key first
   */
  function getWeekKeysToCheck() {
    const keys = [];
    
    // Current week (primary)
    const currentWeekKey = getWeekKeyForDemo();
    keys.push(currentWeekKey);
    
    // Previous week (in case of timezone shifts at week boundary)
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const prevKey = getWeekKeyFormat(yesterday);
    if (prevKey !== currentWeekKey) keys.push(prevKey);
    
    return keys;
  }

  /**
   * Helper to format week key consistently with battle-arena-patch.js
   * Format must be: YYYY_W# (e.g., "2026_W27" with underscore, NO leading zero)
   */
  function getWeekKeyFormat(date) {
    const now = new Date(date);
    const startOfYear = new Date(now.getFullYear(), 0, 1);
    const week = Math.ceil(((now - startOfYear) / 86400000 + startOfYear.getDay() + 1) / 7);
    return now.getFullYear() + '_W' + week;  // IMPORTANT: underscore, no leading zero on week
  }

  /**
   * Get current week key (must match battle-arena-patch.js getWeekKey())
   * Format: "YYYY_W#" (e.g., "2026_W27")
   */
  function getWeekKeyForDemo() {
    return getWeekKeyFormat(new Date());
  }

  /**
   * Update demo player XP (optional - for future dynamic adjustments)
   * This allows you to modify demo player XP without reloading
   * @param demoUid - The demo player uid (e.g., 'demo_1')
   * @param newXP - New XP value
   * @param type - 'weekly' or 'alltime' (optional, updates both if not specified)
   */
  window.updateDemoPlayerXP = function(demoUid, newXP, type) {
    try {
      const updateWeekly = !type || type === 'weekly';
      const updateAlltime = !type || type === 'alltime';
      
      if (updateWeekly) {
        const DEMO_LB_KEY = 'sscai_demo_lb_entries';
        const demoEntries = JSON.parse(localStorage.getItem(DEMO_LB_KEY) || '[]');
        const entry = demoEntries.find(e => e.uid === demoUid);
        if (entry) {
          entry.xp = newXP;
          localStorage.setItem(DEMO_LB_KEY, JSON.stringify(demoEntries));
        }
      }
      
      if (updateAlltime) {
        const DEMO_LB_KEY = 'sscai_demo_lb_entries_alltime';
        const demoEntries = JSON.parse(localStorage.getItem(DEMO_LB_KEY) || '[]');
        const entry = demoEntries.find(e => e.uid === demoUid);
        if (entry) {
          entry.xp = newXP;
          localStorage.setItem(DEMO_LB_KEY, JSON.stringify(demoEntries));
        }
      }
      
      // Trigger leaderboard refresh if BA is available
      if (window.BA && typeof window.BA._renderLeaderboard === 'function') {
        window.BA._renderLeaderboard();
      }
    } catch(error) {
      console.error('[Demo Leaderboard] Error updating XP:', error);
    }
  };

  /**
   * Inspect demo players and week key (for debugging)
   */
  window.inspectDemoLeaderboard = function() {
    const DEMO_LB_KEY_WEEKLY = 'sscai_demo_lb_entries';
    const DEMO_LB_KEY_ALLTIME = 'sscai_demo_lb_entries_alltime';
    const demoDataWeekly = JSON.parse(localStorage.getItem(DEMO_LB_KEY_WEEKLY) || '[]');
    const demoDataAlltime = JSON.parse(localStorage.getItem(DEMO_LB_KEY_ALLTIME) || '[]');
    const currentWeekKey = getWeekKeyForDemo();
    
    console.log('🔍 Demo Leaderboard Inspection:');
    console.log('Current Week Key:', currentWeekKey);
    console.log('═══════════════════════════════════════');
    console.log('📊 LEADERBOARD STATUS:');
    console.log('  WEEKLY tab demo players:', demoDataWeekly.length);
    console.log('  ALL-TIME tab demo players:', demoDataAlltime.length);
    console.log('  Expected: 50 players in EACH tab');
    console.log('═══════════════════════════════════════');
    
    if (demoDataWeekly.length > 0) {
      console.log('');
      console.log('📅 WEEKLY DEMO PLAYERS (This Week):');
      console.log('  Sample #1:', demoDataWeekly[0].name, '- XP:', demoDataWeekly[0].xp, 'Wins:', demoDataWeekly[0].wins);
      console.log('  Sample #25:', demoDataWeekly[24] ? demoDataWeekly[24].name + ' - XP: ' + demoDataWeekly[24].xp : 'N/A');
      console.log('  Sample #50:', demoDataWeekly[49] ? demoDataWeekly[49].name + ' - XP: ' + demoDataWeekly[49].xp : 'N/A');
    }
    
    if (demoDataAlltime.length > 0) {
      console.log('');
      console.log('🌐 ALL-TIME DEMO PLAYERS (Lifetime):');
      console.log('  Sample #1:', demoDataAlltime[0].name, '- XP:', demoDataAlltime[0].xp, 'Wins:', demoDataAlltime[0].wins);
      console.log('  Sample #25:', demoDataAlltime[24] ? demoDataAlltime[24].name + ' - XP: ' + demoDataAlltime[24].xp : 'N/A');
      console.log('  Sample #50:', demoDataAlltime[49] ? demoDataAlltime[49].name + ' - XP: ' + demoDataAlltime[49].xp : 'N/A');
    }
    console.log('═══════════════════════════════════════');
  };

  /**
   * Get all demo players (for debugging or admin features)
   * Returns object with both weekly and all-time sets
   */
  window.getDemoPlayers = function() {
    try {
      const DEMO_LB_KEY_WEEKLY = 'sscai_demo_lb_entries';
      const DEMO_LB_KEY_ALLTIME = 'sscai_demo_lb_entries_alltime';
      return {
        weekly: JSON.parse(localStorage.getItem(DEMO_LB_KEY_WEEKLY) || '[]'),
        alltime: JSON.parse(localStorage.getItem(DEMO_LB_KEY_ALLTIME) || '[]')
      };
    } catch(error) {
      return { weekly: [], alltime: [] };
    }
  };

  /**
   * Clear demo players from localStorage (for testing)
   */
  window.clearDemoPlayers = function() {
    try {
      localStorage.removeItem('sscai_demo_lb_entries');
      localStorage.removeItem('sscai_demo_lb_entries_alltime');
      localStorage.removeItem('sscai_demo_lb_init_time');
      console.log('[Demo Leaderboard] ✅ Cleared all demo players (weekly + all-time)');
    } catch(error) {
      console.error('[Demo Leaderboard] Error clearing:', error);
    }
  };

  /**
   * Reset demo players for all users (reinitialize)
   */
  window.resetDemoPlayers = function() {
    try {
      window.clearDemoPlayers();
      initializeDemoLeaderboard();
      console.log('[Demo Leaderboard] ✅ Reset complete - both WEEKLY and ALL-TIME sets reinitialized');
    } catch(error) {
      console.error('[Demo Leaderboard] Error resetting:', error);
    }
  };

  // Initialize on page load
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeDemoLeaderboard);
  } else {
    // DOM is already ready
    initializeDemoLeaderboard();
  }

  // Also initialize when this script loads (in case it's loaded late)
  initializeDemoLeaderboard();

})();