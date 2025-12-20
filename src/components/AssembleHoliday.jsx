import React, { useState } from 'react';
import Toast from './Toast';

export default function AssembleHoliday({ user, onNavigate, onAddHoliday }) {
    const [step, setStep] = useState(1);
    const [toast, setToast] = useState('');
    const [formData, setFormData] = useState({
        eventType: '',
        format: '',
        address: '',
        participants: { adults: 0, kids: 0 },
        kidsAges: '',
        services: {
            animators: false,
            characters: false,
            decoration: false,
            food: false,
            photo: false,
            music: false
        },
        date: '',
        timeFrom: '',
        timeTo: '',
        budgetFrom: '',
        budgetTo: '',
        comment: ''
    });

    const updateFormData = (field, value) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const updateService = (service) => {
        setFormData(prev => ({
            ...prev,
            services: { ...prev.services, [service]: !prev.services[service] }
        }));
    };

    const nextStep = () => {
        if (step === 1 && !formData.eventType) return setToast('Выберите тип события');
        if (step === 2 && !formData.format) return setToast('Выберите формат');
        if (step === 2 && !formData.address) return setToast('Укажите адрес');
        if (step === 3 && (formData.participants.adults + formData.participants.kids === 0)) return setToast('Укажите количество участников');
        if (step === 5 && (!formData.date || !formData.budgetFrom)) return setToast('Укажите дату и бюджет');
        setStep(prev => prev + 1);
    };

    const prevStep = () => setStep(prev => prev - 1);

    const handleSubmit = () => {
        if (user.uid === 'guest') {
            setToast('Для завершения заказа необходимо войти или зарегистрироваться');
            setTimeout(() => onNavigate('login'), 2000);
            return;
        }
        onAddHoliday(formData);
    };

    const eventTypes = [
        { id: 'kids_bday', label: 'Детский день рождения', icon: '🎂' },
        { id: 'romantic', label: 'Романтический сюрприз', icon: '❤️' },
        { id: 'corporate', label: 'Корпоратив', icon: '🤝' },
        { id: 'outdoor', label: 'Праздник на природе', icon: '🌳' },
        { id: 'other', label: 'Другое', icon: '✨' }
    ];

    const formats = [
        { id: 'home', label: 'Дома', icon: '🏠' },
        { id: 'outdoor', label: 'На свежем воздухе', icon: '🌲' },
        { id: 'venue', label: 'Кафе / Локация', icon: 'restaurant' }
    ];

    const servicesList = [
        { id: 'animators', label: 'Аниматоры', desc: 'Клоуны, принцессы, герои' },
        { id: 'characters', label: 'Ростовые куклы', desc: 'Медведи, динозавры' },
        { id: 'decoration', label: 'Оформление', desc: 'Шары, баннеры, декор' },
        { id: 'food', label: 'Еда / Торт', desc: 'Кейтеринг, сладкий стол' },
        { id: 'photo', label: 'Фото / Видео', desc: 'Профессиональная съемка' },
        { id: 'music', label: 'Ведущий / DJ', desc: 'Музыка и программа' }
    ];

    return (
        <div className="container" style={{ maxWidth: '800px', animation: 'fadeIn 0.5s' }}>
            <h2 style={{ textAlign: 'center', color: '#4f46e5', marginBottom: '20px' }}>
                Собрать праздник <span style={{ fontSize: '0.8em', color: '#666' }}>(Шаг {step}/6)</span>
            </h2>

            <div style={{ height: '4px', background: '#e0e0e0', marginBottom: '30px', borderRadius: '2px' }}>
                <div style={{ height: '100%', width: `${(step / 6) * 100}%`, background: '#4f46e5', transition: 'width 0.3s' }}></div>
            </div>

            <div className="wizard-content" style={{ minHeight: '400px' }}>

                {step === 1 && (
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
                        {eventTypes.map(type => (
                            <div
                                key={type.id}
                                onClick={() => updateFormData('eventType', type.id)}
                                className="product-card"
                                style={{
                                    cursor: 'pointer',
                                    border: formData.eventType === type.id ? '2px solid #4f46e5' : '1px solid rgba(79, 70, 229, 0.1)',
                                    transform: formData.eventType === type.id ? 'scale(1.02)' : 'scale(1)',
                                    height: 'auto',
                                    textAlign: 'center'
                                }}
                            >
                                <div style={{ fontSize: '40px', marginBottom: '10px' }}>{type.icon}</div>
                                <h3 style={{ margin: 0 }}>{type.label}</h3>
                            </div>
                        ))}
                    </div>
                )}

                {step === 2 && (
                    <div>
                        <h3 className="text-large">Где планируется праздник?</h3>
                        <div style={{ display: 'flex', gap: '15px', marginBottom: '20px', flexWrap: 'wrap' }}>
                            {formats.map(fmt => (
                                <div
                                    key={fmt.id}
                                    onClick={() => updateFormData('format', fmt.id)}
                                    className="product-card"
                                    style={{
                                        flex: 1,
                                        minWidth: '150px',
                                        cursor: 'pointer',
                                        border: formData.format === fmt.id ? '2px solid #4f46e5' : '1px solid rgba(79, 70, 229, 0.1)',
                                        textAlign: 'center',
                                        height: 'auto'
                                    }}
                                >
                                    <div style={{ fontSize: '30px' }}>{fmt.icon}</div>
                                    <div>{fmt.label}</div>
                                </div>
                            ))}
                        </div>
                        <label className="form-label">Адрес проведения</label>
                        <input
                            type="text"
                            className="form-input"
                            placeholder="Город, улица, дом..."
                            value={formData.address}
                            onChange={(e) => updateFormData('address', e.target.value)}
                        />
                    </div>
                )}

                {step === 3 && (
                    <div>
                        <h3 className="text-large">Кто будет на празднике?</h3>
                        <div style={{ background: '#fff', padding: '20px', borderRadius: '10px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
                            <div className="flex-between" style={{ marginBottom: '20px' }}>
                                <span style={{ fontSize: '18px' }}>Взрослые</span>
                                <div className="flex-gap" style={{ alignItems: 'center' }}>
                                    <button className="button-secondary" onClick={() => updateFormData('participants', { ...formData.participants, adults: Math.max(0, formData.participants.adults - 1) })}>-</button>
                                    <span style={{ width: '30px', textAlign: 'center', fontSize: '18px' }}>{formData.participants.adults}</span>
                                    <button className="button-secondary" onClick={() => updateFormData('participants', { ...formData.participants, adults: formData.participants.adults + 1 })}>+</button>
                                </div>
                            </div>
                            <div className="flex-between">
                                <span style={{ fontSize: '18px' }}>Дети</span>
                                <div className="flex-gap" style={{ alignItems: 'center' }}>
                                    <button className="button-secondary" onClick={() => updateFormData('participants', { ...formData.participants, kids: Math.max(0, formData.participants.kids - 1) })}>-</button>
                                    <span style={{ width: '30px', textAlign: 'center', fontSize: '18px' }}>{formData.participants.kids}</span>
                                    <button className="button-secondary" onClick={() => updateFormData('participants', { ...formData.participants, kids: formData.participants.kids + 1 })}>+</button>
                                </div>
                            </div>
                        </div>

                        {formData.participants.kids > 0 && (
                            <div style={{ marginTop: '20px' }}>
                                <label className="form-label">Возраст детей (через запятую)</label>
                                <input
                                    type="text"
                                    className="form-input"
                                    placeholder="Например: 5, 8, 10"
                                    value={formData.kidsAges}
                                    onChange={(e) => updateFormData('kidsAges', e.target.value)}
                                />
                            </div>
                        )}
                    </div>
                )}

                {step === 4 && (
                    <div>
                        <h3 className="text-large">Выберите услуги</h3>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '15px' }}>
                            {servicesList.map(srv => (
                                <div
                                    key={srv.id}
                                    onClick={() => updateService(srv.id)}
                                    className="product-card"
                                    style={{
                                        cursor: 'pointer',
                                        border: formData.services[srv.id] ? '2px solid #4f46e5' : '1px solid rgba(79, 70, 229, 0.1)',
                                        background: formData.services[srv.id] ? '#f0f0ff' : '#fff',
                                        height: 'auto',
                                        alignItems: 'flex-start'
                                    }}
                                >
                                    <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
                                        <h4 style={{ margin: '0 0 5px 0' }}>{srv.label}</h4>
                                        {formData.services[srv.id] && <span style={{ color: '#4f46e5' }}>✓</span>}
                                    </div>
                                    <p style={{ margin: 0, fontSize: '14px', color: '#666' }}>{srv.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {step === 5 && (
                    <div>
                        <h3 className="text-large">Когда и какой бюджет?</h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                            <div>
                                <label className="form-label">Дата праздника</label>
                                <input
                                    type="date"
                                    className="form-input"
                                    value={formData.date}
                                    onChange={(e) => updateFormData('date', e.target.value)}
                                />
                            </div>
                            <div className="flex-gap">
                                <div style={{ flex: 1 }}>
                                    <label className="form-label">Время начала</label>
                                    <input
                                        type="time"
                                        className="form-input"
                                        value={formData.timeFrom}
                                        onChange={(e) => updateFormData('timeFrom', e.target.value)}
                                    />
                                </div>
                                <div style={{ flex: 1 }}>
                                    <label className="form-label">Время окончания</label>
                                    <input
                                        type="time"
                                        className="form-input"
                                        value={formData.timeTo}
                                        onChange={(e) => updateFormData('timeTo', e.target.value)}
                                    />
                                </div>
                            </div>

                            <div style={{ marginTop: '10px' }}>
                                <label className="form-label">Бюджет (сом)</label>
                                <div className="flex-gap">
                                    <input
                                        type="number"
                                        className="form-input"
                                        placeholder="От"
                                        value={formData.budgetFrom}
                                        onChange={(e) => updateFormData('budgetFrom', e.target.value)}
                                    />
                                    <input
                                        type="number"
                                        className="form-input"
                                        placeholder="До"
                                        value={formData.budgetTo}
                                        onChange={(e) => updateFormData('budgetTo', e.target.value)}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {step === 6 && (
                    <div>
                        <h3 className="text-large">Итоговая заявка</h3>
                        <div style={{ background: '#fff', padding: '20px', borderRadius: '10px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', border: '1px solid #eee' }}>
                            <p><strong>Тип:</strong> {eventTypes.find(t => t.id === formData.eventType)?.label}</p>
                            <p><strong>Формат:</strong> {formats.find(f => f.id === formData.format)?.label} ({formData.address})</p>
                            <p><strong>Участники:</strong> {formData.participants.adults} взр, {formData.participants.kids} детей</p>
                            <p><strong>Услуги:</strong> {Object.entries(formData.services).filter(([_, v]) => v).map(([k]) => servicesList.find(s => s.id === k)?.label).join(', ') || 'Нет'}</p>
                            <p><strong>Дата:</strong> {formData.date} ({formData.timeFrom} - {formData.timeTo})</p>
                            <p><strong>Бюджет:</strong> {formData.budgetFrom} - {formData.budgetTo} с.</p>
                        </div>
                        <div style={{ marginTop: '20px' }}>
                            <label className="form-label">Комментарий к заказу</label>
                            <textarea
                                className="form-input"
                                rows="3"
                                value={formData.comment}
                                onChange={(e) => updateFormData('comment', e.target.value)}
                            />
                        </div>
                    </div>
                )}

            </div>

            <div className="flex-between" style={{ marginTop: '30px' }}>
                {step > 1 ? (
                    <button className="button-secondary" onClick={prevStep}>Назад</button>
                ) : <div></div>}

                {step < 6 ? (
                    <button className="button-primary" style={{ width: 'auto', paddingLeft: '30px', paddingRight: '30px' }} onClick={nextStep}>
                        Далее
                    </button>
                ) : (
                    <button className="button-primary" style={{ width: 'auto', paddingLeft: '30px', paddingRight: '30px', background: 'linear-gradient(to right, #10b981, #059669)' }} onClick={handleSubmit}>
                        Отправить заявку
                    </button>
                )}
            </div>

            <Toast message={toast} onClose={() => setToast('')} />
        </div>
    );
}
