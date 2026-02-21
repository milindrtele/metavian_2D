document.addEventListener("DOMContentLoaded", function () {
  console.log("Initializing Video.js player...");

  const player = videojs("video_js_player", {
    controls: true,
    autoplay: false,
    preload: "auto",
  });

  player.ready(function () {
    console.log("Video.js is ready!");
  });

  // const buttonArray = [
  //   {
  //     id: "metarealty_video_btn",
  //     videoSrc:
  //       "https://res.cloudinary.com/dyrwl8j9r/video/upload/v1771490788/metavian_2D_website/daddmvs4rr3pjojgue8e.mp4",
  //   },
  //   {
  //     id: "car_config_video_btn",
  //     videoSrc:
  //       "https://res.cloudinary.com/dyrwl8j9r/video/upload/v1771490792/metavian_2D_website/bgpm830mpdmmy7cqwgxm.mp4",
  //   },
  //   {
  //     id: "fashionix_video_btn",
  //     videoSrc:
  //       "https://res.cloudinary.com/dyrwl8j9r/video/upload/v1771490790/metavian_2D_website/tqpo3hxz0ahzzezwtgz5.mp4",
  //   },
  //   {
  //     id: "ARC_pro_video_btn",
  //     videoSrc:
  //       "https://res.cloudinary.com/dyrwl8j9r/video/upload/v1771490787/metavian_2D_website/hqkfpeadqi47simtsyuz.mp4",
  //   },
  //   {
  //     id: "KTS_video_btn",
  //     videoSrc:
  //       "https://res.cloudinary.com/dyrwl8j9r/video/upload/v1771490635/metavian_2D_website/krwrfowb6c9xvntzdpwa.mp4",
  //   },
  //   {
  //     id: "virtual_mart_video_btn",
  //     videoSrc:
  //       "https://res.cloudinary.com/dyrwl8j9r/video/upload/v1771490792/metavian_2D_website/f7cx1qh4unrhdgtqey8k.mp4",
  //   },
  //   {
  //     id: "virtual_experience_center_video_btn",
  //     videoSrc:
  //       "https://res.cloudinary.com/dyrwl8j9r/video/upload/v1771490791/metavian_2D_website/mjfume3s5aqiomjylfuo.mp4",
  //   },
  //   {
  //     id: "virtual_museum_video_btn",
  //     videoSrc:
  //       "https://res.cloudinary.com/dyrwl8j9r/video/upload/v1771490635/metavian_2D_website/krwrfowb6c9xvntzdpwa.mp4",
  //   },
  // ];

  buttonArray.forEach((button) => {
    const btnElement = document.getElementById(button.id);

    btnElement?.addEventListener("click", function () {
      player.src({ type: "video/mp4", src: button.videoSrc });
      player.play();
      document.getElementById("video_player_container").style.display = "block";
    });
  });

  const container = document.getElementById("video_player_container");
  const closeBtn = document.getElementById("close_video");

  closeBtn.addEventListener("click", function () {
    player.pause();
    player.currentTime(0);
    container.style.display = "none";
  });

  function panoVideoViewer() {}

  //pano viewer scene
  import * as THREE from "three";

  let camera, scene, renderer;

  let isUserInteracting = false,
    lon = 0,
    lat = 0,
    phi = 0,
    theta = 0,
    onPointerDownPointerX = 0,
    onPointerDownPointerY = 0,
    onPointerDownLon = 0,
    onPointerDownLat = 0;

  const distance = 0.5;

  init();

  function init() {
    const container = document.getElementById("pano_viewer_container");

    camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.25,
      10,
    );

    scene = new THREE.Scene();

    const geometry = new THREE.SphereGeometry(5, 60, 40);
    // invert the geometry on the x-axis so that all of the faces point inward
    geometry.scale(-1, 1, 1);

    const video = document.getElementById("pano_video");
    video.play();

    const texture = new THREE.VideoTexture(video);
    texture.colorSpace = THREE.SRGBColorSpace;
    const material = new THREE.MeshBasicMaterial({ map: texture });

    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    renderer = new THREE.WebGLRenderer();
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setAnimationLoop(animate);
    container.appendChild(renderer.domElement);

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("pointermove", onPointerMove);
    document.addEventListener("pointerup", onPointerUp);

    //

    window.addEventListener("resize", onWindowResize);
  }

  function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();

    renderer.setSize(window.innerWidth, window.innerHeight);
  }

  function onPointerDown(event) {
    isUserInteracting = true;

    onPointerDownPointerX = event.clientX;
    onPointerDownPointerY = event.clientY;

    onPointerDownLon = lon;
    onPointerDownLat = lat;
  }

  function onPointerMove(event) {
    if (isUserInteracting === true) {
      lon = (onPointerDownPointerX - event.clientX) * 0.1 + onPointerDownLon;
      lat = (onPointerDownPointerY - event.clientY) * 0.1 + onPointerDownLat;
    }
  }

  function onPointerUp() {
    isUserInteracting = false;
  }

  function animate() {
    lat = Math.max(-85, Math.min(85, lat));
    phi = THREE.MathUtils.degToRad(90 - lat);
    theta = THREE.MathUtils.degToRad(lon);

    camera.position.x = distance * Math.sin(phi) * Math.cos(theta);
    camera.position.y = distance * Math.cos(phi);
    camera.position.z = distance * Math.sin(phi) * Math.sin(theta);

    camera.lookAt(0, 0, 0);

    renderer.render(scene, camera);
  }
});
