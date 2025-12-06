import './Contacts.scss'
import YandexMapContacts from './YmapContacts'
function Contacts() {
    return (
        <>
        <div className="contacts">
            <div className="header-side">
                <h1 className='cormorant-garamond-bold'>Контакты</h1>
            </div>
            <div className='contacts-card-container'>
                <div className='contacts-card'>
                    <p>ООО «Альфа-Проект»</p>
                    <div className='contacts-card-title'>
                        <a href='tel:+7 (3842) 49-23-57'>+7 (3842) 49-23-57</a>
                        650023, г. Кемерово, ул. Терешковой, 18, оф. 602
                    </div>
                    <div className='contacts-card-title'>
                        <span>Директор</span>
                        <span>Алексей Николаевич Вельдяскин</span>
                        <a href='tel:+7 905 912 7051'>+7 905 912 7051</a>
                    </div>
                </div>
                <YandexMapContacts />
            </div>
        </div>
        </>
        
    )
}

export default Contacts