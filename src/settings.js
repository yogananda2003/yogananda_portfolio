/* Tunable constants. Change these to feel out the game. */

export const SETTINGS = {
  // Movement
  WALK_SPEED: 6,
  SPRINT_SPEED: 11,
  BIKE_SPEED: 18,
  BIKE_BOOST_MULT: 1.3,
  TURN_LERP: 0.18,

  // World
  WORLD_BOUND: 110,
  FOG_NEAR: 50,
  FOG_FAR: 200,

  // Camera
  CAMERA_DISTANCE: 6,
  CAMERA_LERP: 0.18,
  CAMERA_HEIGHT: 1.8,
  PITCH_MIN: -Math.PI / 2.2,
  PITCH_MAX: Math.PI / 4,

  // Input
  MOUSE_SENSITIVITY_X: 0.0025,
  MOUSE_SENSITIVITY_Y: 0.0018,
  TOUCH_SENSITIVITY: 0.005,

  // District centers (used by world.js and zone detection)
  DISTRICTS: {
    about:      { x: -50, z: -50 },
    projects:   { x:  50, z: -50 },
    experience: { x: -50, z:  50 },
    social:     { x:  50, z:  50 },
  },
};
