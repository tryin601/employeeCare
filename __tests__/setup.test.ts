describe('Test Environment', () => {
  it('should be configured correctly', () => {
    expect(true).toBe(true)
  })

  it('should have jest-dom matchers available', () => {
    const element = document.createElement('div')
    element.textContent = 'Test'
    document.body.appendChild(element)
    
    expect(element).toBeInTheDocument()
    expect(element).toHaveTextContent('Test')
  })
})