import {Component} from 'react';
import {Routes, Route, Navigate} from 'react-router-dom';
import Home from './components/HomeRoute';
import TrendingRoute from './components/TrendingRoute';
import GamingRoute from './components/GamingRoute';
import SavedVideosRoute from './components/SavedVideosRoute';
import VideoItemDetails from './components/VideoItemDetails';
import NotFound from './components/NotFound';
import {createDemoSession} from './demoSession';

import ThemeContext from './context/ThemeContext';
import './App.css';

class App extends Component {
  state = {
    isDarkTheme: false,
    activeTab: 'HOME',
    savedVideos: [],
    sessionStatus: 'loading',
  };

  componentDidMount() {
    const savedVideos = JSON.parse(localStorage.getItem('savedVideos')) || [];
    this.setState({savedVideos});
    this.startDemoSession();
  }

  startDemoSession = async () => {
    this.setState({sessionStatus: 'loading'});
    try {
      await createDemoSession();
      this.setState({sessionStatus: 'ready'});
    } catch {
      this.setState({sessionStatus: 'error'});
    }
  };

  toggleTheme = () => {
    this.setState(prevState => ({isDarkTheme: !prevState.isDarkTheme}));
  };

  changeTab = tab => {
    this.setState({activeTab: tab});
  };

  addToSavedVideo = videoDetails => {
    const {savedVideos} = this.state;
    const videoObject = savedVideos.find(eachVideo => eachVideo.id === videoDetails.id);
    if (!videoObject) {
      const updatedVideos = [...savedVideos, videoDetails];
      this.setState({savedVideos: updatedVideos});
      localStorage.setItem('savedVideos', JSON.stringify(updatedVideos));
    }
  };

  removeFromSavedVideos = id => {
    const updatedVideos = this.state.savedVideos.filter(each => each.id !== id);
    this.setState({savedVideos: updatedVideos});
    localStorage.setItem('savedVideos', JSON.stringify(updatedVideos));
  };

  render() {
    const {isDarkTheme, activeTab, savedVideos, sessionStatus} = this.state;

    if (sessionStatus !== 'ready') {
      return (
        <main
          style={{
            minHeight: '100vh',
            display: 'grid',
            placeItems: 'center',
            padding: '24px',
            background: '#f9f9f9',
            color: '#181818',
            fontFamily: 'Arial, sans-serif',
            textAlign: 'center',
          }}
        >
          <div role={sessionStatus === 'error' ? 'alert' : 'status'}>
            <p>{sessionStatus === 'loading' ? 'Preparing the public video demo…' : 'The demo data service is temporarily unavailable.'}</p>
            {sessionStatus === 'error' && (
              <button type="button" onClick={this.startDemoSession}>Retry demo</button>
            )}
          </div>
        </main>
      );
    }

    return (
      <ThemeContext.Provider
        value={{
          isDarkTheme,
          toggleTheme: this.toggleTheme,
          activeTab,
          changeTab: this.changeTab,
          savedVideos,
          addToSavedVideo: this.addToSavedVideo,
          removeFromSavedVideos: this.removeFromSavedVideos,
        }}
      >
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/trending" element={<TrendingRoute />} />
          <Route path="/gaming" element={<GamingRoute />} />
          <Route path="/saved-videos" element={<SavedVideosRoute />} />
          <Route path="/videos/:id" element={<VideoItemDetails />} />
          <Route path="/not-found" element={<NotFound />} />
          <Route path="*" element={<Navigate to="/not-found" replace />} />
        </Routes>
      </ThemeContext.Provider>
    );
  }
}

export default App;
