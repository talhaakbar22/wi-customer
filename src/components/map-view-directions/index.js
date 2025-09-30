import React from 'react';
import MapViewDirections from 'react-native-maps-directions';
import {GOOGLE_MAPS_APIKEY} from '../../config/Config';
import {Polyline} from 'react-native-maps';

const CustomMapViewDirections = ({
  origin,
  strokeColor,
  destination,
  mapView,
  onReady,
  glowColor,
}) => {
  return (
    <>
      <MapViewDirections
        origin={origin}
        destination={destination}
        apikey={GOOGLE_MAPS_APIKEY}
        strokeWidth={6}
        strokeColor={glowColor}
        resetOnChange={false}
        optimizeWaypoints={true}
        onReady={result => {
          onReady(result);
        }}
        lineCap="round"
        lineJoin="round"
      />

      <MapViewDirections
        origin={origin}
        destination={destination}
        apikey={GOOGLE_MAPS_APIKEY}
        strokeWidth={4} // Main line stroke width
        strokeColor={strokeColor}
        resetOnChange={false}
        optimizeWaypoints={true}
        onReady={result => {
          onReady(result);
        }}
        lineCap="round"
        lineJoin="round"
      />
    </>
  );
};

export default CustomMapViewDirections;
