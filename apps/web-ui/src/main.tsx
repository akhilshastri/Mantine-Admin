import React from 'react'
import ReactDOM from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { MantineProvider, DirectionProvider } from '@mantine/core'
import { ModalsProvider } from '@mantine/modals'
import { Notifications } from '@mantine/notifications'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { theme } from 'shared-ui/styles'
import { useThemeStore } from 'shared-ui'

import '@mantine/core/styles.css'
import 'mantine-react-table/styles.css'

import { router } from './router'

const queryClient = new QueryClient()

function App() {
  const { colorScheme, direction } = useThemeStore()

  return (
    <DirectionProvider initialDirection={direction}>
      <MantineProvider theme={theme} defaultColorScheme={colorScheme}>
        <ModalsProvider>
          <QueryClientProvider client={queryClient}>
            <RouterProvider router={router} />
            <Notifications />
          </QueryClientProvider>
        </ModalsProvider>
      </MantineProvider>
    </DirectionProvider>
  )
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
