export default function Toast({ show }) {
  return (
    <div className={`toast${show ? ' show' : ''}`}>
      <i className="fas fa-check-circle"></i>
      <div>
        <p>تم إرسال طلبك بنجاح!</p>
        <p className="sub">سنتواصل معك قريباً</p>
      </div>
    </div>
  )
}
