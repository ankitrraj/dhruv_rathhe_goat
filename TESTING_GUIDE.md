# Testing Guide - Dhruv Alert Extension

## Step 1: Load Extension in Chrome

1. **Open Chrome Extensions Page:**
   - Chrome me jao: `chrome://extensions/`
   - Ya address bar me type karo: `chrome://extensions/`

2. **Enable Developer Mode:**
   - Top right corner me "Developer mode" toggle ON karo
   - (Toggle button dikhega)

3. **Load Extension:**
   - "Load unpacked" button click karo
   - Folder select karo: `C:\Users\ankit\Documents\dhruv rathhe extenisoins`
   - "Select Folder" click karo

4. **Verify Extension Loaded:**
   - Extension list me "Dhruv Alert" dikhna chahiye
   - Icon (goat image) dikhna chahiye
   - Version "1.1" dikhna chahiye
   - "Errors" section me kuch nahi hona chahiye

---

## Step 2: Test Basic Functionality

### Test 1: Non-Dhruv Video (Should NOT play sound)
1. YouTube open karo: https://www.youtube.com
2. Koi random video open karo (Dhruv Rathee ka nahi)
3. **Expected:** Koi sound nahi aana chahiye

### Test 2: Dhruv Rathee Video (Should play sound)
1. Dhruv Rathee ka video open karo:
   - https://www.youtube.com/@dhruvrathee/videos
   - Koi bhi video click karo
2. **Expected:** 
   - Video open hote hi sound play hona chahiye
   - Sound sirf ek baar play hona chahiye (same video me)

### Test 3: Multiple Videos (Should play each time)
1. Ek Dhruv Rathee video open karo → Sound play hoga
2. Dusra Dhruv Rathee video open karo → Sound phir se play hoga
3. **Expected:** Har naye video me sound play hona chahiye

---

## Step 3: Debug Mode (If Not Working)

Agar sound nahi play ho raha, debug mode ON karo:

1. **Open content.js file**
2. Line 8 pe jao: `const DEBUG = false`
3. Change karo: `const DEBUG = true`
4. **Extension reload karo:**
   - `chrome://extensions/` pe jao
   - "Dhruv Alert" ke neeche "Reload" button click karo

5. **YouTube video open karo**
6. **Console check karo:**
   - YouTube page pe F12 press karo (Developer Tools)
   - "Console" tab open karo
   - Waha logs dikhenge: `[DhruvAlert] ...`

**Console me kya dekhna chahiye:**
```
[DhruvAlert] Extension initialized on: https://www.youtube.com/watch?v=...
[DhruvAlert] URL watcher started
[DhruvAlert] Channel ID found via method 1: UC-CSyyi47VX1lD9zyeABW3w
[DhruvAlert] Checking channel: UC-CSyyi47VX1lD9zyeABW3w
[DhruvAlert] Match found! Playing sound...
[DhruvAlert] Playing sound from: chrome-extension://...
[DhruvAlert] Sound played successfully
```

---

## Step 4: Common Issues & Solutions

### Issue 1: Sound nahi play ho raha
**Solution:**
- Page pe ek baar click karo (autoplay policy)
- Browser volume check karo
- `dhruv_sound.mp3` file verify karo (folder me hona chahiye)

### Issue 2: Extension load nahi ho raha
**Solution:**
- Manifest.json me syntax error check karo
- Console me error dekhne ke liye: `chrome://extensions/` → Extension → "Errors" click karo

### Issue 3: Channel detect nahi ho raha
**Solution:**
- Debug mode ON karo
- Console me check karo: "Channel ID not found" dikh raha hai?
- YouTube page fully load hone ka wait karo (1-2 seconds)

---

## Step 5: Verify All Files

Extension folder me ye files hone chahiye:
```
✅ manifest.json
✅ content.js
✅ dhruv_sound.mp3
✅ icons/goat16x16.jpg
✅ icons/goat48x48.jpg
✅ icons/goat128x128.jpg
```

---

## Quick Test Checklist

- [ ] Extension load ho gaya
- [ ] Icon dikh raha hai
- [ ] Non-Dhruv video me sound nahi aaya
- [ ] Dhruv Rathee video me sound aaya
- [ ] Multiple videos me har baar sound aaya
- [ ] Console me koi error nahi

---

## Success Criteria

✅ **Extension working hai agar:**
- Dhruv Rathee video open karte hi sound play hota hai
- Non-Dhruv videos me sound nahi play hota
- Console me koi error nahi dikhta

❌ **Extension NOT working agar:**
- Sound kabhi nahi play hota
- Console me errors dikhte hain
- Extension load hi nahi hota

---

## Need Help?

Agar kuch issue ho:
1. Debug mode ON karo
2. Console logs check karo
3. Error messages share karo

