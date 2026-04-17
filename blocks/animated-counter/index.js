(function(wp){
    var el=wp.element.createElement;
    var TextControl=wp.components.TextControl;
    var InspectorControls=wp.blockEditor.InspectorControls;
    var PanelBody=wp.components.PanelBody;
    wp.blocks.registerBlockType('flair/animated-counter',{
        edit:function(props){
            var a=props.attributes, s=props.setAttributes;
            return el('div',{className:'flair-counter',style:{textAlign:'center',padding:20,background:'#f8fafc',borderRadius:16}},
                el(InspectorControls,null,
                    el(PanelBody,{title:'Counter Settings',initialOpen:true},
                        el(TextControl,{label:'Number',value:a.number,onChange:function(v){s({number:v});}}),
                        el(TextControl,{label:'Suffix',value:a.suffix,onChange:function(v){s({suffix:v});}}),
                        el(TextControl,{label:'Label',value:a.label,onChange:function(v){s({label:v});}})
                    )
                ),
                el('div',{style:{fontSize:48,fontWeight:800,color:'#ff2d55'}},a.number+a.suffix),
                el('div',{style:{fontSize:12,fontWeight:700,textTransform:'uppercase',letterSpacing:2,color:'#64748b',marginTop:8}},a.label)
            );
        },
        save:function(){return null;}
    });
})(window.wp);
