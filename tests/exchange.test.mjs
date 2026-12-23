import test from 'node:test'
import assert from 'node:assert/strict'
import { library, byId, collections, docURL, topics, formats } from '../src/library.ts'
import { findResources, funnel, periods, departments, summarize } from '../src/logic.ts'

test('every guide links to a customer resource or relevant Ashby documentation', () => {
  for (const property of ['slug', 'id'])
    assert.equal(new Set(library.map((r) => r[property])).size, library.length)
  for (const r of library) {
    assert.ok(r.contributor && r.company && r.facts && r.source.status && r.needs && r.steps.length)
    if (r.source.status === 'Product guide') {
      assert.equal(new URL(r.source.url).hostname, 'docs.ashbyhq.com')
      assert.ok(r.docs.some((d) => docURL(d) === r.source.url))
    } else assert.equal(new URL(r.source.url).hostname, 'www.ashbyhq.com')
    assert.ok(r.docs.length && r.docs.every((ref) => docURL(ref).startsWith('https://docs.ashbyhq.com/')))
    assert.ok(r.related.length && r.related.every((id) => byId(id) && id !== r.id))
  }
  for (const collection of collections) for (const [id] of collection.items) assert.ok(byId(id))
})
test('search supports common words, abbreviations, company names, no results and combined filters', () => {
  const ids = (q, format = '', topic = '') => findResources(q, format, topic).map((r) => r.id)
  assert.deepEqual(ids('  mOnDaY.Com '), ['monday'])
  assert.deepEqual(ids('ai agents'), ['supabase', 'seon', 'attio'])
  assert.ok(!ids('ai').includes('camunda'))
  assert.deepEqual(ids('pass through', 'Dashboard', 'speed'), ['lovable'])
  assert.deepEqual(ids('Accurx', 'Report', 'speed'), ['urgency'])
  assert.deepEqual(ids('supabase', 'Dashboard'), [])
  assert.deepEqual(ids('nonesuch'), [])
  for (const topic of Object.keys(topics)) assert.ok(ids('', '', topic).length)
  for (const format of formats) assert.ok(ids('', format).length)
})
test('all 12 views reconcile exits, conversions, sequential stages and aggregate counts', () => {
  for (const d of departments.keys())
    for (const period of periods.keys()) {
      const { entries, hires, rows, lowest } = funnel(d, period)
      assert.equal(
        entries - hires,
        rows.reduce((t, r) => t + r.lost, 0),
      )
      assert.equal(rows[0].entered, entries)
      assert.equal(rows.at(-1).advanced, hires)
      assert.equal(lowest.rate, Math.min(...rows.map((r) => r.rate)))
      rows.forEach((r, i) => {
        assert.equal(r.rate, r.advanced / r.entered)
        assert.ok(r.rate >= 0 && r.rate <= 1)
        if (i) assert.equal(rows[i - 1].advanced, r.entered)
        for (const metric of ['entered', 'advanced', 'lost']) {
          if (!d)
            assert.equal(
              r[metric],
              [1, 2, 3].reduce((sum, team) => sum + funnel(team, period).rows[i][metric], 0),
            )
          if (period === 2)
            assert.equal(r[metric], funnel(d, 0).rows[i][metric] + funnel(d, 1).rows[i][metric])
        }
      })
    }
})
test('insights count only real events for the selected resource', () => {
  const events = ['view', 'view', 'start', 'complete', 'save', 'unsave', 'source', 'share'].map((event) => ({
    event,
    id: 'lovable',
  }))
  events.push({ event: 'view', id: 'seon' })
  assert.deepEqual(summarize(events, byId('lovable')), {
    views: 2,
    started: 1,
    completed: 1,
    saved: 1,
    shared: 1,
    sources: 1,
    guides: 0,
  })
  assert.equal(summarize([], byId('kit')).views, 0)
})
import { makeGuide } from '../src/guide.ts'
test('take-home guides include sources and instructions without project backstory', () => {
  for (const r of library) {
    const guide = makeGuide(r)
    assert.ok(guide.includes(r.source.url))
    if (r.preview) assert.match(guide, /sample dashboard|Example note|Example hiring plans/)
    assert.doesNotMatch(
      guide,
      /unavailable|synthetic|verified transcript|keynote|independent project|runs locally|unofficial|ashby one|unaffiliated/i,
    )
    assert.ok(r.steps.every(([name, note]) => guide.includes(name) && guide.includes(note)))
    assert.ok(!guide.includes('undefined'))
  }
  assert.ok(makeGuide(byId('lovable')).includes('Engineering\tJan – Mar\t228\t142\t94\t72\t21\t16'))
})

import { tourSteps, tourPath, tourTitle } from '../src/tourSteps.ts'
test('the Lovable tour and offline instructions follow the same sourced steps', () => {
  const item = byId('lovable')
  const guide = makeGuide(item)
  assert.equal(tourPath, 'solution/' + item.slug + '/walkthrough')
  assert.equal(new Set(tourSteps.map((s) => s.id)).size, tourSteps.length)
  assert.equal(tourSteps.length, 10)
  assert(guide.includes(tourTitle))
  for (const [i, step] of tourSteps.entries()) {
    assert(guide.includes(i + 1 + '. ' + step.title + '\n' + step.hint))
    assert(item.docs.includes(step.doc))
    assert(guide.includes(docURL(step.doc)))
  }
  for (const r of library.filter((r) => r.id !== item.id)) assert(!makeGuide(r).includes(tourTitle))
})
test('the sample report matches the Engineering dashboard and the panel exercise', () => {
  const { rows, lowest, hires } = funnel(1, 0)
  assert.deepEqual(
    rows.map((row) => row.entered),
    [228, 142, 94, 72, 21],
  )
  assert.equal(hires, 16)
  assert.equal(lowest.label, 'Work sample')
  assert.equal((100 * lowest.rate).toFixed(1), '29.2')
  assert.equal(rows[2].entered - lowest.entered, 22)
  assert.equal(rows[2].entered - Math.round(lowest.lost / 2), 68)
})

import { plates, agentCases, decisions } from '../src/studySteps.ts'
import { existsSync } from 'node:fs'
import { productTours, tourFor, needs } from '../src/tourSteps.ts'
import { cases } from '../src/practiceCases.ts'
import { instructions, samples } from '../src/examples.ts'
test('all product walkthroughs have their own steps, public sources and text equivalents', () => {
  assert.deepEqual(productTours.map((t) => t.id).sort(), library.map((r) => r.id).sort())
  for (const tour of productTours) {
    const item = byId(tour.id)
    assert.equal(tour.path, 'solution/' + item.slug + '/walkthrough')
    const guide = makeGuide(item)
    assert(tour.steps.length >= 6)
    assert.equal(new Set(tour.steps.map((s) => s.id)).size, tour.steps.length)
    for (const step of tour.steps) {
      assert(item.docs.includes(step.doc))
      assert(guide.includes(step.hint))
    }
  }
  const agent = makeGuide(byId('supabase'))
  assert(agent.includes(instructions) && agent.includes(samples[1].note))
  assert(agent.includes('https://docs.ashbyhq.com/ashby-agents'))
})
test('each customer has a working exercise with matching source material', () => {
  for (const r of library) {
    if (r.preview) continue
    assert.equal(cases[r.id].clues.length, r.steps.length)
    assert(makeGuide(r).includes(cases[r.id].check))
  }
})

test('each hiring goal leads to a distinct walkthrough that is searchable by need', () => {
  for (const key of ['goal', 'mobileGoal', 'path'])
    assert.equal(new Set(productTours.map((t) => t[key])).size, productTours.length)
  for (const t of productTours) {
    assert(!t.goal.includes(byId(t.id).company))
    for (const term of [t.goal, t.mobileGoal]) assert(findResources(term, '', '').some((r) => r.id === t.id))
  }
})
test('the Legora exercise ends with a draft and a handoff for a new market', () => {
  const tour = tourFor('legora')
  const guide = makeGuide(byId('legora'))
  assert.deepEqual(
    tour.steps.map((s) => s.id),
    [
      'newJob',
      'pickTemplate',
      'frontend',
      'jobLocation',
      'singapore',
      'jobInfo',
      'plan',
      'planNext',
      'owners',
      'draft',
    ],
  )
  assert.match(guide, /Frontend Engineer/)
  assert.match(guide, /Singapore/)
  assert.match(guide, /Leave the job in draft/)
  assert.match(guide, /New markets/)
  assert.match(guide, /https:\/\/docs.ashbyhq.com\/job-templates/)
  assert.match(guide, /https:\/\/docs.ashbyhq.com\/creating-and-opening-jobs/)
})

test('each guide has a single place under a hiring need, including two separate Accurx guides', () => {
  assert.equal(needs.length, 4)
  assert.deepEqual(needs.flatMap((n) => n.items).sort(), library.map((r) => r.id).sort())
  for (const n of needs) {
    assert(n.items.length <= 3)
    assert.equal(new Set(n.items.map((id) => byId(id).company)).size, n.items.length)
    for (const id of n.items) assert(findResources(n.title, '', '').some((r) => r.id === id))
  }
})
test('report controls are inside their sourced images and the selected view', () => {
  for (const t of productTours)
    for (const s of t.steps) {
      if (!s.frame) continue
      const [iw, ih, source, extension] = plates[s.frame]
      assert(existsSync(new URL('../src/screens/' + s.frame + '.' + extension, import.meta.url)))
      assert(byId(t.id).docs.includes(source))
      const [vx, vy, vw, vh] = s.view ?? [0, 0, iw, ih]
      const [x, y, w, h] = s.target
      assert(vx >= 0 && vy >= 0 && vx + vw <= iw && vy + vh <= ih, s.id)
      assert(x >= vx && y >= vy && w > 0 && h > 0 && x + w <= vx + vw && y + h <= vy + vh, s.id)
    }
})
test('the seven scenarios and agent prompts travel with the correct downloads', () => {
  assert.deepEqual(Object.keys(decisions).sort(), Object.keys(cases).sort())
  for (const [id, item] of Object.entries(decisions)) {
    const text = makeGuide(byId(id))
    for (const value of [item.question, ...item.choices, item.reason, cases[id].check])
      assert(text.includes(value))
    if (agentCases[id]) assert(text.includes(agentCases[id].prompt))
  }
})

test('walkthrough topics are unique, searchable and identify both Accurx guides', () => {
  assert.equal(new Set(productTours.map((t) => t.topic)).size, library.length)
  for (const tour of productTours) {
    assert(tour.topic.trim())
    assert(findResources(tour.topic, '', '').some((r) => r.id === tour.id))
  }
  assert.equal(productTours.find((t) => t.id === 'lovable').topic, 'Hiring funnel dashboard')
  assert.equal(productTours.find((t) => t.id === 'camunda').topic, 'Scheduling delays')
  assert.notEqual(
    productTours.find((t) => t.id === 'urgency').topic,
    productTours.find((t) => t.id === 'accurx').topic,
  )
})

import { actionFor, featuredTeams, choices } from '../src/catalog.ts'

test('every customer has one logo destination and both Accurx topics stay available', () => {
  const companies = featuredTeams.map((id) => byId(id).company)
  assert.deepEqual(new Set(companies), new Set(library.map((r) => r.company)))
  assert.equal(companies.length, 9)
  assert.deepEqual(
    featuredTeams.filter((id) => byId(id).company === 'Accurx'),
    ['accurx'],
  )
  assert.ok(choices.urgency && choices.accurx)
  for (const id of featuredTeams)
    assert(productTours.some((t) => t.id === id && t.path.endsWith('/walkthrough')))
})

test('all walkthroughs have a distinct searchable lead, tool, preview, and progress action', () => {
  assert.deepEqual(Object.keys(choices).sort(), productTours.map((t) => t.id).sort())
  assert.equal(new Set(Object.values(choices).map((c) => c.lead)).size, 10)
  for (const { id, steps } of productTours) {
    const { lead, tool, caption } = choices[id]
    assert(lead && tool && caption)
    for (const query of [lead, tool])
      assert(
        findResources(query, '', '').some((r) => r.id === id),
        query,
      )
    assert.equal(actionFor(0, steps.length), 'Start')
    assert.equal(actionFor(steps.length - 1, steps.length), 'Resume')
    assert.equal(actionFor(steps.length, steps.length), 'Review')
  }
})

import { industries } from '../src/library.ts'
test('each customer has a searchable industry that stays with its downloadable guides', () => {
  assert.deepEqual(new Set(library.map((r) => r.company)), new Set(Object.keys(industries)))
  for (const r of library) {
    const { label } = industries[r.company]
    assert.ok(label.trim())
    assert(findResources(label, '', '').some(({ id }) => id === r.id))
    assert(makeGuide(r).includes(r.company + ' · ' + label))
  }
})
test('industry search supports familiar alternatives and combines with hiring challenges', () => {
  const ids = (q, topic = '') => findResources(q, '', topic).map((r) => r.id)
  assert.deepEqual(ids('healthcare'), ['accurx', 'urgency'])
  assert.deepEqual(ids('healthtech', 'speed'), ['urgency'])
  assert.deepEqual(ids('legaltech'), ['legora'])
  assert.deepEqual(ids('devtools'), ['supabase'])
  assert.deepEqual(ids('CRM'), ['attio'])
})
