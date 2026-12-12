import { screen } from '@testing-library/react'
import { renderWithProviders } from '../helpers/renderWithProviders'
import Contact from '@/components/Contact'

describe('Contact', () => {
  it('рендерит все 5 контактных ссылок', () => {
    renderWithProviders(<Contact />)
    expect(screen.getByText('Email')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Telegram' })).toBeInTheDocument()
    expect(screen.getByText('Instagram')).toBeInTheDocument()
    expect(screen.getByText('GitHub')).toBeInTheDocument()
    expect(screen.getByText('LinkedIn')).toBeInTheDocument()
  })

  it('Email ведёт на mailto', () => {
    renderWithProviders(<Contact />)
    const emailLink = screen.getByText('Email').closest('a')
    expect(emailLink).toHaveAttribute('href', 'mailto:bargystvelp@gmail.com')
  })

  it('Telegram ведёт на t.me без открытия новой вкладки', () => {
    renderWithProviders(<Contact />)
    const tgLink = screen.getByRole('link', { name: 'Telegram' })
    expect(tgLink).toHaveAttribute('href', 'https://t.me/bargystvelp')
    expect(tgLink).not.toHaveAttribute('target', '_blank')
  })

  it.each([
    ['en', 'Open in Telegram'],
    ['ru', 'Открыть в Telegram'],
  ] as const)('показывает подпись Telegram на ссылке в приложение без запасной ссылки (%s)', (lang, appName) => {
    renderWithProviders(<Contact />, { lang })
    const appLink = screen.getByRole('link', { name: appName })
    expect(appLink).toHaveAttribute('href', 'tg://resolve?domain=bargystvelp')
    expect(appLink).not.toHaveAttribute('target')
    expect(appLink).toHaveTextContent(/^Telegram$/)
    const webLinks = screen.getAllByRole('link').filter(link => link.getAttribute('href') === 'https://t.me/bargystvelp')
    expect(webLinks).toEqual([screen.getByRole('link', { name: 'Telegram' })])
  })

  it('GitHub ведёт на github.com', () => {
    renderWithProviders(<Contact />)
    const ghLink = screen.getByText('GitHub').closest('a')
    expect(ghLink).toHaveAttribute('href', 'https://github.com/BargystV')
  })

  it.each(['GitHub', 'Instagram', 'LinkedIn'])('%s открывается в новой вкладке', (name) => {
    renderWithProviders(<Contact />)
    const link = screen.getByRole('link', { name })
    expect(link).toHaveAttribute('target', '_blank')
    expect(link).toHaveAttribute('rel', 'noopener noreferrer')
  })

  it('mailto не открывается в новой вкладке', () => {
    renderWithProviders(<Contact />)
    const emailLink = screen.getByText('Email').closest('a')
    expect(emailLink).not.toHaveAttribute('target')
  })
})
