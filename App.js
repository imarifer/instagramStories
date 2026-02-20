import { StyleSheet, Text, View, Image, TouchableOpacity, Modal } from 'react-native';
import { useState } from 'react';

export default function App() {
  const [numFollowers, setFollowers] = useState(0);
  const [visibleModal, setVisibleModal] = useState(false);
  const [vistas, setVistas] = useState(0);
  const [viendo, setViendo] = useState(0);
  const [statusStory, setStatusStory] = useState("Historia no vista");
  const [colorStatus, setColorStatus] = useState('#4bda43');

  const handleFollowers = () => {
    setFollowers(numFollowers => numFollowers + 1);
  }

  const handleUnfollowers = () => {
    setFollowers(
      numFollowers => {
        if(numFollowers === 0){
          return numFollowers;
        }else{
          return numFollowers - 1;
        }
      }
    );2
  }

  const handleModal = () => {
    setVisibleModal(true);
    setVistas(vistas => vistas + 1);
    setViendo(1);
  }

  const handleClose = () => {
    setVisibleModal(!visibleModal);
    setColorStatus('lightgrey');
    setStatusStory('Vista');
  }

  return (
    <View style={styles.container}>
      <Modal animationType='slide' transparent={false} visible={visibleModal}>
        <View style={styles.containerStory}>
          <View style={{width: '100%', height: '8%', display: 'flex', flexDirection: 'row', marginLeft: 10}}>
            <View style={{width: '11%', height: '70%', borderRadius: '100%', marginBottom: 15, marginTop: 15}}>
              <Image source={require('./assets/images/profile.jpeg')} style={{resizeMode: 'cover', width: '100%', height: '100%', borderRadius: 100}}></Image>
            </View>
            <View style={{width: '70%', height: '50%', marginLeft: 10, marginTop: 25, display: 'flex', flexDirection: 'row'}}>
              <Text style={{fontWeight: 'bold'}}>bts.bighitofficial</Text>
              <View style={{width: '5%', height: '48%', marginTop: 5}}>
                <Image source={require('./assets/images/ig-verificado.png')} style={{resizeMode: 'contain', width: '100%', height: '100%'}}></Image>
              </View>
            </View>
          </View>

          <View style={{width: '100%', height: '82%', padding: 10, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
            <Image source={require('./assets/images/destacada-2.jpeg')} style={{resizeMode: 'cover', width: '100%', height: '90%'}}></Image>
            <Text style={{fontSize: 20, color: 'white'}}>¡Happy Birthday🎂!</Text>
          </View>
          <View  style={{width: '100%', height: '10%', display: 'flex', flexDirection: 'row'}}>
            <TouchableOpacity style={{width: '30%', height: '50%', backgroundColor: '#0095f6', ...styles.buttonsFollow, marginLeft: 10, marginTop: 15}}>
              <Text style={{fontWeight: 'bold', color: 'white'}} onPress={() => handleClose()}>Cerrar historia</Text>
            </TouchableOpacity>
            <Text style={{marginLeft: 10, marginTop: 24, fontWeight: 'bold', color: 'white'}}>Views: {vistas}</Text>
            <Text style={{marginLeft: 10, marginTop: 24, fontWeight: 'bold', color: 'white'}}>Viewing: {viendo}</Text>
          </View>
        </View>
      </Modal>

      <View style={styles.contAditional}>
        <View style={{width: '8%', height: '50%', marginLeft: 10}}>
          <Image source={require('./assets/images/atras.png')} style={{resizeMode: 'cover', width: '100%', height: '100%'}}></Image>
        </View>
        <Text style={{fontSize: 25, fontWeight: 'bold', marginLeft: 20}}>bts.bighitofficial</Text>
        <View style={{width: '5%', height: '48%', marginTop: 1}}>
          <Image source={require('./assets/images/ig-verificado.png')} style={{resizeMode: 'contain', width: '100%', height: '100%'}}></Image>
        </View>
        <View style={{width: '10%', height: '80%', marginLeft: 10}}>
          <Image source={require('./assets/images/notificacion.png')} style={{resizeMode: 'contain', width: '100%', height: '100%'}}></Image>
        </View>
        <View style={{width: '7%', height: '50%', marginLeft: 15}}>
          <Image source={require('./assets/images/puntos.png')} style={{resizeMode: 'contain', width: '100%', height: '100%'}}></Image>
        </View>
      </View>


      <View style={styles.contInfo}>
        <View style={{width: '30%', height: '100%', display: 'flex', gap: 5}}>
          <TouchableOpacity style={{width: '75%', height: '75%', borderRadius: '100%', marginLeft: 10, marginTop: 5, borderColor: colorStatus, borderWidth: 4}} onPress={() => {handleModal()}}>
            <Image source={require('./assets/images/profile.jpeg')} style={{resizeMode: 'cover', width: '95%', height: '95%', ...styles.storyStyle}}></Image>
          </TouchableOpacity>
          <View style={styles.storyStatus}>
            <Text style={{fontSize: 10, textAlign: 'center', color: '#9CA2A8'}}>{statusStory}</Text>
          </View>
        </View>
        <View style={{width: '66%', height: '100%', marginLeft: 30, marginTop: 10, display: 'flex', flexDirection: 'column', gap: 10}}>
          <View style={{width: '100%', height: '30%'}}>
            <Text style={{fontSize: 15,fontWeight: 'bold'}}>BTS official</Text>
          </View>
          <View style={{width: '100%', height: '60%', display: 'flex', flexDirection: 'row'}}>
            <View style={{width: '29%', height: '100%'}}>
              <Text style={{fontSize: 15,fontWeight: 'bold'}}>4</Text>
              <Text>posts</Text>
            </View>
            <View style={{width: '33%', height: '100%'}}>
              <Text style={{fontSize: 15,fontWeight: 'bold'}}>{numFollowers}</Text>
              <Text>followers</Text>
            </View>
            <View style={{width: '33%', height: '100%'}}>
              <Text style={{fontSize: 15,fontWeight: 'bold'}}>11</Text>
              <Text>following</Text>
            </View>
          </View>
        </View>
      </View>

      <View style={styles.contDescription}>
        <Text style={{color: 'lightgrey'}}>Musician/band</Text>
        <Text>2026.03.20.1PM KST OAM ET</Text>
        <Text style={{fontWeight: 'bold'}}>See translation</Text>
        <Text style={{fontWeight: 'bold'}}>bts.link.to/ARIRANG and 1 more</Text>
      </View>

      <View style={styles.contFollowers}>
        <View style={{width: '10%', height: '90%', borderRadius: '100%'}}>
          <Image style={{width: '100%', height: '100%', resizeMode: 'cover', borderRadius: 100}} source={require('./assets/images/follower-1.jpeg')}></Image>
        </View>
        <View style={{width: '10%', height: '90%', borderRadius: '100%'}}>
          <Image style={{width: '100%', height: '100%', resizeMode: 'cover', borderRadius: 100}} source={require('./assets/images/follower-2.jpeg')}></Image>
        </View>
        <View style={{width: '10%', height: '90%', borderRadius: '100%'}}>
          <Image style={{width: '100%', height: '100%', resizeMode: 'cover', borderRadius: 100}} source={require('./assets/images/follower-3.jpeg')}></Image>
        </View>
        <View style={{width: '70%', height: '100%', marginLeft: 5}}>
          <Text>Followed by diann.chz, ximm.jk and 1426 others</Text>
        </View>
      </View>

      <View style={styles.contButtons}>
        <TouchableOpacity style={{width: '47%', height: '90%', backgroundColor: '#0095f6', ...styles.buttonsFollow}} onPress={() => handleFollowers()}>
          <Text style={{fontSize: 15, fontWeight: 'bold', color: 'white'}}>Follow</Text>
        </TouchableOpacity>
        <TouchableOpacity style={{width: '48%', height: '90%', backgroundColor: '#0095f6', ...styles.buttonsFollow}} onPress={() => handleUnfollowers()}>
          <Text style={{fontSize: 15, fontWeight: 'bold', color: 'white'}}>Unfollow</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.contDest}>
        <View style={{width: '50%', height: '80%', ...styles.destacadas}}>
          <View style={{width: '40%', height: '100%', borderWidth: 3, borderColor: 'lightgrey', borderRadius: '100%'}}>
            <Image style={{width: '95%', height: '95%', resizeMode: 'cover', borderRadius: 100, ...styles.storyStyle}} source={require('./assets/images/destacada-1.jpeg')}></Image>
          </View>
          <View style={{width: '40%', height: '100%', borderWidth: 3, borderColor: 'lightgrey', borderRadius: '100%'}}>
            <Image style={{width: '95%', height: '95%', resizeMode: 'cover', borderRadius: 100, ...styles.storyStyle}} source={require('./assets/images/destacada-2.jpeg')}></Image>
          </View>
        </View>
        <View style={{width: '50%', height: '20%', ...styles.destacadas}}>
          <View style={{width: '40%', height: '100%', display: 'flex', alignItems: 'center'}}>
            <Text>HYYY</Text>
          </View>
          <View style={{width: '40%', height: '100%', display: 'flex', alignItems: 'center'}}>
            <Text>V</Text>
          </View>
        </View>
      </View>

      <View style={styles.contPost}>
        <View style={{display: 'flex', flexDirection: 'row', width: '100%', height: '60%'}}> 
          <View style={{width: '33.3%', height: '100%'}}>
            <Image style={{width: '100%', height: '100%', resizeMode: 'cover'}} source={require('./assets/images/post-1.jpeg')}></Image>
          </View>
          <View style={{width: '33.3%', height: '100%'}}>
            <Image style={{width: '100%', height: '100%', resizeMode: 'cover'}} source={require('./assets/images/post-2.jpeg')}></Image>
          </View>
          <View style={{width: '33.3%', height: '100%'}}>
            <Image style={{width: '100%', height: '100%', resizeMode: 'cover'}} source={require('./assets/images/post-3.jpeg')}></Image>
          </View>
        </View>
        <View style={{display: 'flex', flexDirection: 'row', width: '100%', height: '40%'}}>
          <View style={{width: '33.3%', height: '100%'}}>
            <Image style={{width: '100%', height: '100%', resizeMode: 'cover'}} source={require('./assets/images/post-4.jpeg')}></Image>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  contAditional: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    height: '5%'
  }, 
  contInfo: {
    display: 'flex',
    flexDirection: 'row',
    width: '100%',
    height: '15%',
    paddingTop: 10
  },
  contDescription: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    width: '100%',
    height: '12%',
    paddingLeft: 10,
  },
  contFollowers:{
    display: 'flex',
    flexDirection: 'row',
    width: '100%',
    height: '5%',
    paddingLeft: 10,
  },
  contButtons: {
    display: 'flex',
    flexDirection: 'row',
    width: '100%',
    height: '5%',
    gap: 8,
    paddingLeft: 10
  },
  contDest: {
    width: '100%',
    height: '12%',
    marginTop: 10,
    marginBottom: 10
  },
  contPost: {
    width: '100%',
    height: '33%',
  },
  buttonsFollow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 5,
    marginTop: 5
  },
  destacadas: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center', 
    gap: 20
  },
  containerStory: {
    display: 'flex',
    flexDirection: 'column',
    width: '100%',
    height: '100%',
    backgroundColor: '#828282'
  },
  storyStyle: {
    borderRadius: 100, 
    marginTop: 2, 
    marginBottom: 2, 
    marginLeft: 2, 
    marginRight: 2
  },
  storyStatus: {
    width: '80%', 
    height: '15%', 
    borderColor: '#56585b',
    backgroundColor: '#56585b', 
    borderWidth: 1, 
    marginLeft: 10, 
    marginRight: 10, 
    borderRadius: 10
  }
});
