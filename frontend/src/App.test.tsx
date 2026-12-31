import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, expect, test, vi } from 'vitest'
import App from './App'

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

test('APIが応答したら、その状態を表示する', async () => {
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue(Response.json({ status: 'ok' })))

  render(<App />)

  expect(await screen.findByText('API: ok')).toBeDefined()
})

test('APIがエラーを返したら、つながらないと表示する', async () => {
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue(Response.json({ status: 'ok' }, { status: 500 })))

  render(<App />)

  expect(await screen.findByText('API: つながりません')).toBeDefined()
})