/** Reelwright's own browser checks, run by `site-kit verify` after the ones every site gets. */

/** The reel's controls stay inside every cut in a short window, and captions stay on through a switch. */
async function reel({ newContext, base, ok, fail }) {
  const context = await newContext({ viewport: { width: 1280, height: 600 } })
  const page = await context.newPage()
  await page.goto(`${base}/skills/reelwright/`, { waitUntil: 'networkidle' })
  await page.locator('#reel').scrollIntoViewIfNeeded()
  await page.locator('.rw-controls').getByRole('button', { name: 'Captions' }).click()
  const problems = []
  for (const cut of ['Vertical', 'Square', 'Landscape']) {
    await page.locator('#reel').getByRole('tab', { name: cut }).click()
    await page.waitForTimeout(900)
    const r = await page.evaluate(() => {
      const frame = document.querySelector('.rw-frame').getBoundingClientRect()
      const track = document.querySelector('.rw-frame video[data-on]').textTracks[0]
      return {
        clipped: [...document.querySelectorAll('.rw-controls button')].some((b) => b.getBoundingClientRect().left < frame.left || b.getBoundingClientRect().right > frame.right),
        mode: track.mode,
      }
    })
    if (r.clipped) problems.push(`the ${cut} cut clips its controls`)
    if (r.mode !== 'showing') problems.push(`captions are ${r.mode} on the ${cut} cut`)
  }
  await page.waitForFunction(() => document.querySelector('.rw-frame video[data-on]').textTracks[0].cues?.length > 0, null, { timeout: 5000 }).catch(() => problems.push('the captions file has no cues'))
  if (problems.length) fail(`reel: ${problems.join('; ')}`)
  else ok('the reel: controls fit every cut, and captions stay on through a switch')
  await context.close()
}

/** The reel plays, keeps playing through a cut switch and pauses, with its controls in step and no work while it's still. */
async function playback({ newContext, base, ok, fail }) {
  const context = await newContext({ viewport: { width: 1280, height: 800 } })
  const page = await context.newPage()
  await page.addInitScript(() => {
    window.frames_ = 0
    const raf = window.requestAnimationFrame.bind(window)
    window.requestAnimationFrame = (fn) => {
      window.frames_ += 1
      return raf(fn)
    }
  })
  await page.goto(`${base}/skills/reelwright/`, { waitUntil: 'networkidle' })
  await page.locator('#reel').scrollIntoViewIfNeeded()
  if (!(await page.evaluate(() => document.createElement('video').canPlayType('video/mp4; codecs="avc1.42E01E"')))) {
    // Playwright's own Chromium has no H.264; Chrome does.
    fail("the reel: this browser can't play MP4s; set CHROME_PATH to a Chrome that can")
    return context.close()
  }
  const problems = []
  const controls = page.locator('.rw-controls-over')
  /** Half a second in one state: the button's label, whether the playhead moved, and the frames asked for. */
  const expect = async (when, playing) => {
    const label = playing ? 'Pause the video' : 'Play the video'
    await controls.getByRole('button', { name: label }).waitFor({ timeout: 5000 }).catch(() => problems.push(`${when}, there's no "${label}" button`))
    const look = () => page.evaluate(() => [document.querySelector('.rw-playhead').style.left, window.frames_])
    await page.waitForTimeout(300)
    const [left, frames] = await look()
    await page.waitForTimeout(500)
    const [leftAfter, framesAfter] = await look()
    if ((left !== leftAfter) !== playing) problems.push(`${when}, the playhead ${playing ? 'stands still' : 'moves'}`)
    if (!playing && framesAfter - frames > 5) problems.push(`${when}, the page still asks for ${framesAfter - frames} frames in half a second`)
  }
  const switchTo = async (cut) => {
    await page.locator('#reel').getByRole('tab', { name: cut }).click()
    await page.locator(`.rw-frame video[data-on][src*="${cut.toLowerCase()}"]`).waitFor({ timeout: 5000 }).catch(() => problems.push(`the ${cut} cut never showed`))
  }
  await expect('before the first play', false)
  await controls.getByRole('button', { name: 'Play the video' }).click()
  await expect('playing', true)
  await switchTo('Square')
  await expect('after a switch', true)
  await controls.getByRole('button', { name: 'Pause the video' }).click()
  await expect('paused', false)
  await switchTo('Vertical')
  await expect('switched while paused', false)
  if (problems.length) fail(`the reel: ${problems.join('; ')}`)
  else ok('the reel plays, switches cuts and pauses, with its controls in step')
  await context.close()
}

/** Reelwright's demos move on screen and rest off it, and the Pause button holds them, then lets them go. */
async function demoTiles({ newContext, base, ok, fail }) {
  const context = await newContext({ viewport: { width: 1280, height: 800 } })
  const page = await context.newPage()
  await page.goto(`${base}/skills/reelwright/catalog/transitions/`, { waitUntil: 'networkidle' })
  // Each tile's running animations, by whether the tile is anywhere near the screen.
  const running = () => page.evaluate(() => {
    const count = { near: 0, far: 0 }
    for (const tile of document.querySelectorAll('.rwd-stage')) {
      const { top, bottom } = tile.getBoundingClientRect()
      const n = tile.getAnimations({ subtree: true }).filter((a) => a.playState === 'running').length
      if (bottom > 0 && top < innerHeight) count.near += n
      else if (bottom < -100 || top > innerHeight + 100) count.far += n
    }
    return count
  })
  const problems = []
  const expect = async (when, moving) => {
    await page.waitForTimeout(300)
    const { near, far } = await running()
    if (near > 0 !== moving) problems.push(`${when}, ${near} animations run on screen`)
    if (far) problems.push(`${when}, ${far} animations run off screen`)
  }
  await expect('at the top', true)
  await page.evaluate(() => scrollTo(0, document.querySelector('.rw-cards').getBoundingClientRect().bottom + scrollY - innerHeight))
  await expect('scrolled down', true)
  await page.getByRole('button', { name: 'Pause the demos' }).click()
  await expect('paused', false)
  await page.getByRole('button', { name: 'Play the demos' }).click()
  await expect('playing again', true)
  if (problems.length) fail(`reelwright demos: ${problems.join('; ')}`)
  else ok("Reelwright's demos rest off screen, and pause and play from their button")
  await context.close()
}

/** The reel says so when a video can't load, for the first play and for a cut switch, and trying again works. */
async function reelFailure({ newContext, base, ok, fail }) {
  const context = await newContext({ viewport: { width: 1280, height: 800 } })
  const page = await context.newPage()
  let broken = true
  await page.route('**/*.mp4', (route) => (broken ? route.fulfill({ contentType: 'video/mp4', body: 'not a video' }) : route.fallback()))
  await page.goto(`${base}/skills/reelwright/`, { waitUntil: 'networkidle' })
  const problems = []
  const controls = page.locator('.rw-controls-over')
  const message = page.locator('.rw-failed').filter({ hasText: 'didn’t load' })
  const comes = (locator) => locator.waitFor({ timeout: 5000 }).then(() => true, () => false)
  await controls.getByRole('button', { name: 'Play the video' }).click()
  if (!(await comes(message))) problems.push("a video that can't load says nothing")
  broken = false
  await controls.getByRole('button', { name: 'Play the video' }).click()
  if (!(await comes(controls.getByRole('button', { name: 'Pause the video' })))) problems.push("trying again doesn't play it")
  if (await message.count()) problems.push('the message stays once it plays')
  broken = true
  const tab = (name) => page.locator('#reel').getByRole('tab', { name })
  await tab('Square').click()
  if (!(await comes(message))) problems.push("a cut that can't load says nothing")
  if ((await tab('Landscape').getAttribute('aria-selected')) !== 'true') problems.push("the tabs don't return to the cut still showing")
  broken = false
  await tab('Square').click()
  if (!(await comes(page.locator('.rw-frame video[data-on][src*="square"]')))) problems.push("picking the cut again doesn't load it")
  if (await message.count()) problems.push('the message stays once the cut shows')
  if (problems.length) fail(`the reel: ${problems.join('; ')}`)
  else ok("the reel says so when a video can't load, and trying again works")
  await context.close()
}

/** The tip button takes the page's theme: Reelwright leaves its colors to tipjar. */
async function tipColors({ newContext, base, ok, fail }) {
  const context = await newContext({ viewport: { width: 1280, height: 800 } })
  const page = await context.newPage()
  await page.goto(`${base}/skills/reelwright/`, { waitUntil: 'networkidle' })
  const color = () => page.getByRole('button', { name: 'Support' }).evaluate((b) => getComputedStyle(b).backgroundColor)
  const before = await color()
  await page.locator('header').getByRole('button').first().click()
  await page.waitForTimeout(400)
  if ((await color()) === before) fail('the tip button keeps its color when the theme changes')
  else ok("the tip button takes the page's theme")
  await context.close()
}

export default async function run(kit) {
  // One at a time: playback counts frames, which a busy machine drops.
  for (const check of [reel, playback, demoTiles, reelFailure, tipColors]) await check(kit)
}
