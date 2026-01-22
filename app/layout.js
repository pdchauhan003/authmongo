function RootLayout({children}){
  return(
    <>
      <html>
        <body>
          <h1>Authentication User</h1>
          {children}
        </body>
      </html>
    </>
  )
}
export default RootLayout;