'use client'

import { useEffect } from 'react'
import Script from 'next/script'

let mapInstance = null

export default function YandexMapContacts() {
  const initMap = () => {
    if (!window.ymaps || mapInstance) return

    window.ymaps.ready(() => {
      if (mapInstance) return

      const aplha_objects = [
        [55.351518, 86.137171,
          '650023, г. Кемерово, ул. Терешковой, 18, оф. 602',
          'ООО "Альфа-Проект"'],
      ]

      const myGeoObjects = aplha_objects.map((item) =>
        new window.ymaps.Placemark(
          [item[0], item[1]],
          {
            hintContent: item[2],
            balloonContent: item[3],
          },
          {
            iconLayout: 'default#image',
            iconImageHref: '/Home/Ymap/map_icon_2.svg',
            iconImageSize: [20, 20],
            iconImageOffset: [-10, -10],
            hideIconOnBalloonOpen: false,
          }
        )
      )

      const CustomClusterContent = window.ymaps.templateLayoutFactory.createClass(
        `<div style="color: #FFFFFF; font-weight: bold;">$[properties.geoObjects.length]</div>`
      )

      const clusterer = new window.ymaps.Clusterer({
        clusterIcons: [
          {
            href: '/Home/Ymap/map_icon_2.svg',
            size: [30, 30],
            offset: [-15, -15],
          },
          {
            href: '/Home/Ymap/map_icon_2.svg',
            size: [40, 40],
            offset: [-20, -20],
          },
          {
            href: '/Home/Ymap/map_icon_2.svg',
            size: [50, 50],
            offset: [-25, -25],
          },
        ],
        clusterIconContentLayout: CustomClusterContent,
        clusterIconContentOffset: [0, 0],
        clusterNumbers: [10, 50],
      })

      mapInstance = new window.ymaps.Map('mapcontacts', {
        center: [55.351518, 86.137171],
        zoom: 12,
        controls: [],
      })

      clusterer.add(myGeoObjects)
      mapInstance.geoObjects.add(clusterer)
    })
  }

  useEffect(() => {
    // Проверим, загружен ли уже скрипт
    if (window.ymaps) {
      initMap()
    }

    return () => {
      if (mapInstance) {
        mapInstance.destroy()
        mapInstance = null
        const container = document.getElementById('mapcontacts')
        if (container) container.innerHTML = ''
      }
    }
  }, [])

  return (
    <>
      <div className='ymap-contacts' id="mapcontacts"></div>
      <Script
        src="https://api-maps.yandex.ru/2.1/?apikey=35e69fa1-b8ab-4812-b2ff-bcb4f27cc874&lang=ru_RU"
        strategy="afterInteractive"
        onLoad={initMap}
      />
    </>
  )
}
