const contactDetails = [
  {
    title: 'Email',
    details: 'contact@aprikosventure.com',
    link: 'mailto:contact@aprikosventure.com',
  },
  {
    title: 'Address',
    details: 'Karvesvingen 5, 0579 Oslo, Norway',
  },
];

export default function ContactInfo() {
  return (
    <dl className="mt-12 border-t border-hairline">
      {contactDetails.map((item) => (
        <div key={item.title} className="flex flex-col gap-1 border-b border-hairline py-5 lg:flex-row lg:items-baseline lg:gap-8">
          <dt className="flex-shrink-0 text-[14px] text-ash lg:w-24">{item.title}</dt>
          <dd className="text-[17px] text-paper">
            {item.link ? (
              <a href={item.link} className="-my-3 inline-flex min-h-11 items-center transition-colors hover:text-gold-light">
                {item.details}
              </a>
            ) : (
              item.details
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}
