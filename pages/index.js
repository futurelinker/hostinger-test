import Head from "next/head";
import Image from "next/image";
import { Geist, Geist_Mono } from "next/font/google";
import styles from "@/styles/Home.module.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function Home() {
  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#f5f5f5',
      padding: '2rem',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    }}>
      <div style={{
        maxWidth: '600px',
        margin: '0 auto',
        backgroundColor: '#fff',
        borderRadius: '8px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
        padding: '2rem'
      }}>
        <h1 style={{
          marginTop: 0,
          marginBottom: '1.5rem',
          color: '#333',
          borderBottom: '2px solid #673ab7',
          paddingBottom: '0.5rem'
        }}>
          🔧 Environment Variables Test
        </h1>

        <div style={{
          backgroundColor: '#e8f5e9',
          borderLeft: '4px solid #4caf50',
          padding: '1rem',
          marginBottom: '1.5rem',
          borderRadius: '0 4px 4px 0'
        }}>
          <h2 style={{ margin: '0 0 0.75rem 0', color: '#2e7d32', fontSize: '1.1rem' }}>
            Client-side Variables
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <div>
              <span style={{ color: '#666' }}>App Name: </span>
              <code style={{
                backgroundColor: '#c8e6c9',
                padding: '0.2rem 0.5rem',
                borderRadius: '4px',
                fontWeight: 'bold',
                color: '#1b5e20'
              }}>
                {process.env.NEXT_PUBLIC_APP_NAME || 'not set'}
              </code>
            </div>
            <div>
              <span style={{ color: '#666' }}>Environment: </span>
              <code style={{
                backgroundColor: '#c8e6c9',
                padding: '0.2rem 0.5rem',
                borderRadius: '4px',
                fontWeight: 'bold',
                color: '#1b5e20'
              }}>
                {process.env.NEXT_PUBLIC_ENVIRONMENT || 'not set'}
              </code>
            </div>
          </div>
        </div>

        <div style={{
          backgroundColor: '#fff3e0',
          borderLeft: '4px solid #ff9800',
          padding: '1rem',
          borderRadius: '0 4px 4px 0'
        }}>
          <h2 style={{ margin: '0 0 0.75rem 0', color: '#e65100', fontSize: '1.1rem' }}>
            Server-side Variables
          </h2>
          <p style={{ margin: 0, color: '#666' }}>
            These are only accessible on the server. Check the API endpoint:
          </p>
          
            <a href="/api/config"
            style={{
              display: 'inline-block',
              marginTop: '0.75rem',
              backgroundColor: '#ff9800',
              color: '#fff',
              padding: '0.5rem 1rem',
              borderRadius: '4px',
              textDecoration: 'none',
              fontWeight: 'bold'
            }}
          >
            /api/config →
          </a>
        </div>

        <p style={{
          marginTop: '1.5rem',
          marginBottom: 0,
          fontSize: '0.85rem',
          color: '#999',
          textAlign: 'center'
        }}>
          Hostinger Node.js Web Apps Test
        </p>
      </div>
    </div>
  );
}
